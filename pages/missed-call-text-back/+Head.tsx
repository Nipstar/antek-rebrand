import { PRICES, PRICE_TEXT } from '../../src/data/pricing'
import { faqs } from './faqs'

export function Head() {
  const title = 'Missed Call Text Back Service UK | Antek Automation'
  const description =
    'Missed call text back for UK trades and service businesses: every missed caller gets a text in seconds. Included with our AI receptionist from £97/month.'
  const canonical = 'https://www.antekautomation.com/missed-call-text-back'

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.antekautomation.com/' },
      { '@type': 'ListItem', position: 2, name: 'AI Receptionist', item: 'https://www.antekautomation.com/ai-receptionist' },
      { '@type': 'ListItem', position: 3, name: 'Missed Call Text Back', item: canonical },
    ],
  }

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${canonical}#service`,
    name: 'Missed Call Text Back',
    description: `Missed call text back for UK businesses. When a call goes unanswered the caller gets a text straight away and can reply by text. Included with the AI receptionist, from ${PRICE_TEXT.receptionistMonthly} with ${PRICE_TEXT.receptionistSetup}, or available as a separate service.`,
    provider: { '@id': 'https://www.antekautomation.com/#organization' },
    serviceType: 'Missed Call Text Back',
    areaServed: { '@type': 'Country', name: 'United Kingdom' },
    audience: { '@type': 'BusinessAudience', name: 'UK trades and service businesses' },
    url: canonical,
    offers: [
      {
        '@type': 'Offer',
        name: 'Starter',
        description: `${PRICES.receptionist.starter.minutes} minutes included per month, ${PRICE_TEXT.receptionistOverage}.`,
        price: String(PRICES.receptionist.starter.monthly),
        priceCurrency: 'GBP',
        priceSpecification: { '@type': 'UnitPriceSpecification', price: String(PRICES.receptionist.starter.monthly), priceCurrency: 'GBP', unitText: 'month' },
      },
      {
        '@type': 'Offer',
        name: 'Standard',
        description: `${PRICES.receptionist.standard.minutes} minutes included per month, ${PRICE_TEXT.receptionistOverage}. Adds CRM and API integrations.`,
        price: String(PRICES.receptionist.standard.monthly),
        priceCurrency: 'GBP',
        priceSpecification: { '@type': 'UnitPriceSpecification', price: String(PRICES.receptionist.standard.monthly), priceCurrency: 'GBP', unitText: 'month' },
      },
    ],
  }

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }

  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />

      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Antek Automation" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </>
  )
}
