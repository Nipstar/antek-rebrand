import { useEffect, useRef, useState, type FormEvent } from 'react';
import type { RetellWebClient } from 'retell-client-js-sdk';
import { Mic, Phone } from 'lucide-react';
import type { RetellDemo } from '../data/retellDemos';

type Stage = 'ready' | 'connecting' | 'live' | 'ended' | 'sent' | 'error';

interface DemoCallProps {
  demo: RetellDemo;
  /** where the visitor is, for the lead alert; defaults to this page's path */
  page?: string;
}

const BUTTON =
  'w-full bg-coral text-ink px-4 py-3 border-2 border-ink shadow-brutal-xs font-sans font-bold uppercase text-sm hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all duration-150 flex items-center justify-center gap-2 disabled:opacity-60';
const FIELD =
  'w-full bg-charcoal border-2 border-hairline focus:border-coral outline-none text-cream placeholder:text-muted px-3 py-2.5 text-base';

const errorName = (err: unknown) => (err instanceof Error || err instanceof DOMException ? err.name : 'unknown');

function micMessage(err: unknown): string {
  switch (errorName(err)) {
    case 'NotAllowedError':
      return 'Your microphone is blocked for this page. Allow it in your browser settings, reload the page, then try again.';
    case 'NotFoundError':
      return 'We could not find a microphone on this device.';
    case 'NotReadableError':
    case 'AbortError':
      return 'Another app is using your microphone. Close it, then try again.';
    default:
      return `We could not use your microphone. (${errorName(err)})`;
  }
}

// One industry demo: talk to the live agent, then leave your details.
// Used in the card modal on this site and on /demo/<slug>, which our other sites embed.
export function DemoCall({ demo, page }: DemoCallProps) {
  const clientRef = useRef<RetellWebClient | null>(null);
  const mounted = useRef(true);
  const [stage, setStage] = useState<Stage>('ready');
  const [speaking, setSpeaking] = useState(false);
  const [callId, setCallId] = useState('');
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      clientRef.current?.stopCall();
      clientRef.current = null;
    };
  }, []);

  const start = async () => {
    setError('');
    setStage('connecting');
    if (!navigator.mediaDevices?.getUserMedia || typeof RTCPeerConnection === 'undefined') {
      setError('This browser window cannot use your microphone. Open this page in Safari or Chrome, then try again.');
      setStage('error');
      return;
    }
    // Ask for the microphone first, so a refusal gets a clear message and no call is started.
    // Held until the call has its own stream: Safari can ask again if it is released early.
    let mic: MediaStream;
    try {
      mic = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch (err) {
      if (!mounted.current) return;
      setError(micMessage(err));
      setStage('error');
      return;
    }
    try {
      const [{ RetellWebClient }, res] = await Promise.all([
        import('retell-client-js-sdk'),
        fetch('/api/retell-web-call', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ demo: demo.slug, page: page || window.location.pathname }),
        }),
      ]);
      if (!res.ok) throw new Error('Could not start the demo call');
      const session = (await res.json()) as {
        call_id: string;
        access_token: string;
        transport?: 'gateway' | 'livekit';
        ice_servers?: RTCIceServer[];
      };
      if (!mounted.current) return;

      const client = new RetellWebClient();
      clientRef.current = client;
      client.on('call_started', () => {
        setCallId(session.call_id);
        setStage('live');
      });
      client.on('agent_start_talking', () => setSpeaking(true));
      client.on('agent_stop_talking', () => setSpeaking(false));
      client.on('call_ended', () => setStage((s) => (s === 'live' ? 'ended' : s)));
      client.on('error', () => {
        client.stopCall();
        setError('The call dropped. Please try again.');
        setStage('error');
      });
      await client.startCall({
        accessToken: session.access_token,
        callId: session.call_id,
        transport: session.transport,
        iceServers: session.ice_servers,
        sampleRate: 24000,
      });
      // Closed while connecting: hang up rather than leave a call running.
      if (!mounted.current) client.stopCall();
    } catch (err) {
      console.error('Demo call failed to start', err);
      clientRef.current?.stopCall();
      if (!mounted.current) return;
      setError(`The demo could not start. Please try again. (${errorName(err)})`);
      setStage('error');
    } finally {
      mic.getTracks().forEach((t) => t.stop());
    }
  };

  const end = () => {
    clientRef.current?.stopCall();
    setStage('ended');
  };

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const value = (k: string) => String(data.get(k) ?? '').trim();
    if (!value('mobile') && !value('email')) {
      setError('Please add a mobile number or an email address.');
      return;
    }
    setError('');
    setSending(true);
    try {
      const res = await fetch('/api/demo-lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          callId,
          name: value('name'),
          business: value('business'),
          mobile: value('mobile'),
          email: value('email'),
          website: value('website'),
          smsConsent: data.get('smsConsent') === 'on',
        }),
      });
      if (!res.ok) {
        const body = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(body.error || '');
      }
      setStage('sent');
    } catch (err) {
      const message = err instanceof Error && err.message ? err.message : 'That did not send.';
      setError(`${message} You can also ring Andy on 0333 038 9960.`);
    } finally {
      setSending(false);
    }
  };

  if (stage === 'sent') {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-center p-6 gap-4" role="status">
        <p className="font-display font-extrabold text-2xl uppercase text-cream">Thanks, got it</p>
        <p className="text-body">Andy will be in touch. If it is quicker, ring 0333 038 9960.</p>
      </div>
    );
  }

  if (stage === 'ended') {
    return (
      <form onSubmit={submit} className="flex-1 overflow-y-auto p-5 space-y-3">
        <p className="font-display font-extrabold text-xl uppercase text-cream">Want this for your business?</p>
        <p className="text-sm text-body">Leave your details and Andy will get in touch about setting one up on your own number.</p>
        <label className="block text-sm text-cream">
          Your name
          <input name="name" required maxLength={100} autoComplete="name" className={FIELD} />
        </label>
        <label className="block text-sm text-cream">
          Business name (optional)
          <input name="business" maxLength={150} autoComplete="organization" className={FIELD} />
        </label>
        <label className="block text-sm text-cream">
          Mobile
          <input name="mobile" type="tel" maxLength={30} autoComplete="tel" className={FIELD} />
        </label>
        <label className="block text-sm text-cream">
          Email
          <input name="email" type="email" maxLength={200} autoComplete="email" className={FIELD} />
        </label>
        <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
        <label className="flex items-start gap-3 text-sm text-body">
          <input name="smsConsent" type="checkbox" className="mt-1 w-4 h-4 shrink-0 accent-coral" />
          <span>Text me a booking link too. Up to 4 texts over 10 days, reply STOP any time.</span>
        </label>
        {error && <p role="alert" className="text-sm text-coral">{error}</p>}
        <button type="submit" disabled={sending} className={BUTTON}>
          {sending ? 'Sending...' : 'Get in touch with me'}
        </button>
        <div className="flex items-center justify-between text-xs text-muted">
          <button type="button" onClick={start} className="underline hover:text-coral">Try the demo again</button>
          <a href="/privacy-policy" target="_blank" rel="noopener noreferrer" className="underline hover:text-coral">Privacy policy</a>
        </div>
      </form>
    );
  }

  const live = stage === 'live';
  return (
    <div className="flex-1 flex flex-col min-h-0">
      <div className="flex-1 overflow-y-auto flex flex-col items-center justify-center text-center p-6 gap-5">
        <div className="relative w-28 h-28 flex items-center justify-center" aria-hidden="true">
          {live && <div className={`absolute inset-0 border-2 rounded-full animate-pulse ${speaking ? 'border-coral' : 'border-sage'}`} />}
          <div className={`w-20 h-20 rounded-full border-2 border-ink flex items-center justify-center ${live ? (speaking ? 'bg-coral' : 'bg-sage') : stage === 'connecting' ? 'bg-muted' : 'bg-cream'}`}>
            <Mic className="w-9 h-9 text-ink" />
          </div>
        </div>
        <div role="status">
          <p className="font-display font-extrabold text-lg uppercase text-cream">
            {stage === 'connecting' ? 'Connecting...' : live ? (speaking ? 'Agent speaking' : 'Listening to you') : `Talk to our ${demo.label} agent`}
          </p>
          <p className="text-sm text-body mt-2 max-w-xs">
            {stage === 'error' ? error : live ? 'Talk to it like a customer would.' : demo.blurb}
          </p>
        </div>
        {/* Kept next to the text, not pinned to the bottom, where Safari's toolbar can cover it. */}
        <div className="w-full max-w-xs">
        {live ? (
          <button type="button" onClick={end} className={BUTTON}><Phone className="w-4 h-4" />End call</button>
        ) : (
          <button type="button" onClick={start} disabled={stage === 'connecting'} className={BUTTON}>
            <Mic className="w-4 h-4" />{stage === 'error' ? 'Try again' : stage === 'connecting' ? 'Connecting...' : 'Start talking'}
          </button>
        )}
        <p className="text-xs text-muted text-center mt-3">Demo calls are recorded.</p>
        </div>
      </div>
    </div>
  );
}
