import { PRICES } from '../../../src/data/pricing'

export function Head() {
  return (
    <>
      <title>GEO Audit | Cited by ChatGPT &amp; AI Search | Antek Automation</title>
      <meta
        name="description"
        content="Is AI recommending you or your competitors? Our GEO audit checks your visibility in ChatGPT, Perplexity & Google AI Overviews. From £247, UK-wide, fast."
      />
      <link rel="canonical" href="https://www.antekautomation.com/services/geo-audit" />

      {/* Open Graph */}
      <meta property="og:title" content="GEO Audit | Cited by ChatGPT & AI Search | Antek Automation" />
      <meta
        property="og:description"
        content="Is AI recommending you or your competitors? Our GEO audit checks your visibility in ChatGPT, Perplexity & Google AI Overviews. From £247, UK-wide, fast."
      />
      <meta property="og:url" content="https://www.antekautomation.com/services/geo-audit" />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Antek Automation" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content="GEO Audit | Cited by ChatGPT & AI Search | Antek Automation" />
      <meta
        name="twitter:description"
        content="Is AI recommending you or your competitors? Our GEO audit checks your visibility in ChatGPT, Perplexity & Google AI Overviews. From £247, UK-wide, fast."
      />

      {/* BreadcrumbList Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              {
                '@type': 'ListItem',
                position: 1,
                name: 'Home',
                item: 'https://www.antekautomation.com/',
              },
              {
                '@type': 'ListItem',
                position: 2,
                name: 'Services',
                item: 'https://www.antekautomation.com/#services',
              },
              {
                '@type': 'ListItem',
                position: 3,
                name: 'GEO Audit',
                item: 'https://www.antekautomation.com/services/geo-audit',
              },
            ],
          }),
        }}
      />

      {/* Service Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Service',
            '@id': 'https://www.antekautomation.com/services/geo-audit#service',
            name: 'GEO Audit',
            description:
              'Generative Engine Optimisation audit assessing your business visibility in AI-generated search results from ChatGPT, Perplexity, Google AI Overviews and Claude. Includes technical setup review, content structure analysis, citation readiness scoring and prioritised action plan.',
            provider: {
              '@type': 'Organization',
              '@id': 'https://www.antekautomation.com/#organization',
              name: 'Antek Automation',
              url: 'https://www.antekautomation.com',
            },
            areaServed: {
              '@type': 'Country',
              name: 'United Kingdom',
            },
            serviceType: 'GEO Audit',
            url: 'https://www.antekautomation.com/services/geo-audit',
            offers: [
              {
                '@type': 'Offer',
                name: 'Free AI Visibility Check',
                price: '0',
                priceCurrency: 'GBP',
                description: 'Free check of whether ChatGPT, Perplexity, Gemini and Google AI Overviews name your business or your competitors.',
              },
              {
                '@type': 'Offer',
                name: 'Quick Check',
                price: String(PRICES.geo.quickCheck),
                priceCurrency: 'GBP',
                description: 'AI visibility test across 4 platforms, 10 real customer prompts tested, citation readiness score, top 5 priorities, Loom video walkthrough + 1-page PDF. Delivered within 24 hours.',
              },
              {
                '@type': 'Offer',
                name: 'Full Audit',
                price: String(PRICES.geo.fullAudit),
                priceCurrency: 'GBP',
                description: 'Everything in Quick Check plus full technical crawlability review, schema audit, content structure analysis, 3 competitor benchmarks, 30+ test prompts, effort/impact action plan, PDF report + 30-min video walkthrough. Delivered within 24 hours.',
              },
              {
                '@type': 'AggregateOffer',
                name: 'Audit + Fix',
                lowPrice: String(PRICES.geo.auditFixFrom),
                priceCurrency: 'GBP',
                offerCount: '1',
                description: 'Full Audit included plus hands-on implementation: schema deployment, content restructuring, llms.txt setup, directory submissions, re-test to measure improvement. Final price scoped to site size and complexity.',
              },
              {
                '@type': 'Offer',
                name: 'Monthly GEO Retainer',
                price: String(PRICES.geo.retainerFrom),
                priceCurrency: 'GBP',
                priceSpecification: { '@type': 'UnitPriceSpecification', price: String(PRICES.geo.retainerFrom), priceCurrency: 'GBP', unitText: 'MONTH' },
                description: `From £${PRICES.geo.retainerFrom}/month. ${PRICES.geo.retainerMinimumMonths}-month foundation period, then rolling monthly.`,
              },
            ],
            potentialAction: {
              '@type': 'ScheduleAction',
              target: {
                '@type': 'EntryPoint',
                urlTemplate: 'https://www.antekautomation.com/contact',
                actionPlatform: 'https://schema.org/DesktopWebPlatform',
              },
              description: 'Book a free AI visibility check',
            },
          }),
        }}
      />

      {/* FAQPage Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: [
              {
                '@type': 'Question',
                name: 'What is a GEO audit?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'A GEO audit assesses how visible your business is in AI-generated search results from ChatGPT, Perplexity, Google AI Overviews and Claude. It evaluates your technical setup, content structure, authority signals and citation readiness, then provides a prioritised action plan.',
                },
              },
              {
                '@type': 'Question',
                name: 'How is GEO different from SEO?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: "SEO focuses on ranking in Google’s traditional results. GEO focuses on getting cited in AI-generated answers. AI engines prioritise content clarity, structured data and extractable statements over keyword density and backlink volume.",
                },
              },
              {
                '@type': 'Question',
                name: 'How long does a GEO audit take?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: "All audits are delivered within 24 hours. Ongoing fixes are handled through the Monthly GEO Retainer.",
                },
              },
              {
                '@type': 'Question',
                name: 'Which AI platforms do you test?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'ChatGPT (including ChatGPT Search), Perplexity, Google AI Overviews, Claude and Gemini. We use real prompts your customers would actually type.',
                },
              },
              {
                '@type': 'Question',
                name: 'Do I need GEO if I already rank well on Google?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: "Yes. Many businesses rank well in Google’s blue links but are completely absent from AI-generated answers. GEO and SEO complement each other, but they’re different disciplines.",
                },
              },
              {
                '@type': 'Question',
                name: 'What’s included in a GEO retainer?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: `AI citation monitoring across 5 platforms, content updates based on what AI is currently rewarding, schema maintenance as standards evolve, new Q&A content for emerging search prompts, a monthly citation report, and a quarterly strategy call. From £${PRICES.geo.retainerFrom}/month, rolling monthly, typically starting after a ${PRICES.geo.retainerMinimumMonths}-month foundation period.`,
                },
              },
              {
                '@type': 'Question',
                name: 'What size business is this for?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: "We’ve priced this for small businesses and SMBs — sole traders through to companies with up to 50 staff. If you’re spending money on Google Ads or SEO but haven’t thought about AI search yet, this is for you.",
                },
              },
              {
                '@type': 'Question',
                name: 'Is a GEO audit a one-time thing or ongoing work?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Both, in sequence. The audit is a one-off snapshot of where you stand today. Fixing the issues found is also a defined project. But maintaining and growing your AI visibility is ongoing — because AI models update, competitors don’t stand still, and the content patterns that get cited evolve over time. Most clients do an audit first, then move to a monthly retainer once the foundations are in place. You won’t see meaningful results from a one-off fix after 6 months unless someone is actively maintaining it.',
                },
              },
            ],
          }),
        }}
      />
      {/* Speakable Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            name: 'GEO Audit — AI Search Visibility for UK Businesses',
            url: 'https://www.antekautomation.com/services/geo-audit',
            author: {
              '@type': 'Person',
              '@id': 'https://www.antekautomation.com/#founder',
              name: 'Andy Norman',
              jobTitle: 'Founder',
              sameAs: ['https://www.linkedin.com/in/andy-norman-ab78443a1'],
            },
            keywords: [
              'Generative Engine Optimisation',
              'AI search visibility',
              'ChatGPT citations',
              'Schema markup',
              'Content structure for AI',
              'AI crawler optimisation',
            ],
            about: [
              { '@type': 'Thing', name: 'Generative engine optimization', sameAs: 'https://en.wikipedia.org/wiki/Generative_engine_optimization' },
              { '@type': 'Thing', name: 'Generative artificial intelligence', sameAs: 'https://en.wikipedia.org/wiki/Generative_artificial_intelligence' },
              { '@type': 'Thing', name: 'Search engine optimization', sameAs: 'https://en.wikipedia.org/wiki/Search_engine_optimization' },
              { '@type': 'Thing', name: 'ChatGPT', sameAs: 'https://en.wikipedia.org/wiki/ChatGPT' },
            ],
            speakable: {
              '@type': 'SpeakableSpecification',
              cssSelector: ['h1', 'section p.text-lg'],
            },
          }),
        }}
      />
    </>
  );
}
