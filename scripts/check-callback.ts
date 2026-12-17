// Run: npx tsx scripts/check-callback.ts
import assert from 'node:assert/strict'
import { CALLBACK_FALLBACK, normaliseMobile, readReply } from '../src/utils/callback'

assert.equal(normaliseMobile('07700 900-123'), '07700900123')
assert.equal(normaliseMobile('01264 123456'), null)
assert.equal(normaliseMobile('0770090012'), null)
assert.equal(readReply({ ok: true, when: 'now' }).sent, true)
assert.equal(readReply({ ok: true, when: 'morning' }).message, "Thanks, we'll ring you from 9am.")
assert.equal(readReply({ ok: false, error: 'Try later.' }).message, 'Try later.')
assert.equal(readReply({ ok: true }).sent, false)
assert.equal(readReply(null).message, CALLBACK_FALLBACK)
console.log('callback checks passed')
