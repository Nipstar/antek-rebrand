import { PRICES } from '../../../src/data/pricing'

export function Head() {
  return (
    <>
      <title>GEO Agency UK | Generative Engine Optimisation — Antek</title>
      <meta
        name="description"
        content="UK GEO agency getting businesses cited by ChatGPT, Claude, Perplexity and Google AI Overviews. Citability, schema, llms.txt and entity building. From £247."
      />
      <link rel="canonical" href="https://www.antekautomation.com/services/geo" />

      {/* Open Graph */}
      <meta property="og:title" content="GEO Agency UK | Generative Engine Optimisation — Antek" />
      <meta
        property="og:description"
        content="UK GEO agency getting businesses cited by ChatGPT, Claude, Perplexity and Google AI Overviews. Citability, schema, llms.txt and entity building. From £247."
      />
      <meta property="og:url" content="https://www.antekautomation.com/services/geo" />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Antek Automation" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content="GEO Agency UK | Generative Engine Optimisation — Antek" />
      <meta
        name="twitter:description"
        content="UK GEO agency getting businesses cited by ChatGPT, Claude, Perplexity and Google AI Overviews. Citability, schema, llms.txt and entity building. From £247."
      />

      {/* BreadcrumbList Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.antekautomation.com/' },
              { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://www.antekautomation.com/#services' },
              {
                '@type': 'ListItem',
                position: 3,
                name: 'Generative Engine Optimisation',
                item: 'https://www.antekautomation.com/services/geo',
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
            name: 'Generative Engine Optimisation',
            description:
              'Generative engine optimisation (GEO) structures a business’s website, data and off-site presence so AI engines — ChatGPT, Claude, Perplexity, Gemini and Google AI Overviews — cite and recommend it in their answers. Includes citability optimisation, schema and structured data, llms.txt and AI crawler access, entity and citation building, and monthly AI answer monitoring.',
            provider: {
              '@type': 'Organization',
              '@id': 'https://www.antekautomation.com/#organization',
              name: 'Antek Automation',
              url: 'https://www.antekautomation.com',
            },
            areaServed: { '@type': 'Country', name: 'United Kingdom' },
            serviceType: 'Generative Engine Optimisation',
            url: 'https://www.antekautomation.com/services/geo',
            offers: [
              { '@type': 'Offer', name: 'Free AI Visibility Check', price: '0', priceCurrency: 'GBP', description: 'Free AI Visibility Check — where you stand across the engines, in plain English, within 48 hours. No call, no obligation.' },
              { '@type': 'Offer', name: 'Quick Check', price: String(PRICES.geo.quickCheck), priceCurrency: 'GBP', description: 'One-off scored GEO audit: citability, schema, llms.txt, crawler access, entity consistency, competitor citations, and a prioritised fix list.' },
              { '@type': 'Offer', name: 'Monthly GEO Retainer', price: String(PRICES.geo.retainerFrom), priceCurrency: 'GBP', priceSpecification: { '@type': 'UnitPriceSpecification', price: String(PRICES.geo.retainerFrom), priceCurrency: 'GBP', unitText: 'MONTH' }, description: 'Monthly GEO Retainer — fixes, citation building and engine monitoring. Audit + Fix projects from £' + PRICES.geo.auditFixFrom + `. ${PRICES.geo.retainerMinimumMonths}-month foundation period, then rolling monthly.` },
            ],
            potentialAction: {
              '@type': 'ScheduleAction',
              target: {
                '@type': 'EntryPoint',
                urlTemplate: 'https://www.antekautomation.com/services/geo#visibility-check',
                actionPlatform: 'https://schema.org/DesktopWebPlatform',
              },
              description: 'Get a free AI Visibility Check',
            },
          }),
        }}
      />

      {/* FAQPage Schema — matches the on-page FAQ verbatim */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: [
              {
                '@type': 'Question',
                name: 'What does a GEO agency actually do?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Technical and content work that makes your business citable by AI engines: structured data, citable page copy, llms.txt, crawler access, and building consistent mentions on sources the models trust. Then monthly measurement of whether it’s working.',
                },
              },
              {
                '@type': 'Question',
                name: 'How long before we see AI citations?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Technical fixes land in days; citations typically start appearing within 6–12 weeks depending on your starting point and sector competition. We won’t promise a date, and you should be wary of anyone who does.',
                },
              },
              {
                '@type': 'Question',
                name: 'Which AI engines do you cover?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'ChatGPT, Claude, Perplexity, Gemini and Google AI Overviews. If a new engine matters to UK buyers, we add it to monitoring at no extra charge.',
                },
              },
              {
                '@type': 'Question',
                name: 'Do you work UK-wide?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Yes. We’re based in Andover, Hampshire and work remote-first — same service whether you’re in Winchester or Glasgow.',
                },
              },
              {
                '@type': 'Question',
                name: 'Is GEO a replacement for SEO?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'No. GEO gets you into AI answers; SEO still wins Google rankings, and the two feed each other. If you need both handled together, see our AI SEO services.',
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
            name: 'Generative Engine Optimisation Agency — Antek Automation',
            url: 'https://www.antekautomation.com/services/geo',
            author: {
              '@type': 'Person',
              '@id': 'https://www.antekautomation.com/#founder',
              name: 'Andy Norman',
              jobTitle: 'Founder',
              sameAs: ['https://www.linkedin.com/in/andy-norman-ab78443a1'],
            },
            keywords: [
              'Generative Engine Optimisation',
              'Answer Engine Optimisation',
              'AI search visibility',
              'ChatGPT citations',
              'Schema markup',
              'llms.txt',
              'Entity and citation building',
            ],
            about: [
              { '@type': 'Thing', name: 'Generative engine optimization', sameAs: 'https://en.wikipedia.org/wiki/Generative_engine_optimization' },
              { '@type': 'Thing', name: 'Generative artificial intelligence', sameAs: 'https://en.wikipedia.org/wiki/Generative_artificial_intelligence' },
              { '@type': 'Thing', name: 'Large language model', sameAs: 'https://en.wikipedia.org/wiki/Large_language_model' },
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
