import { CONTRACT_TERMS, PRICES } from '../../src/data/pricing';
import { productOrganizations } from '../../src/data/products';

import reviewsData from '../../src/data/reviews.json'

export function Head() {
  const homePageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": "https://www.antekautomation.com/#webpage",
    "url": "https://www.antekautomation.com/",
    "name": "Antek Automation | AI Automation Agency UK",
    "alternateName": "Antek AI Automation",
    "headline": "AI Automation Agency UK",
    "alternativeHeadline": "AI That Works for Your Business",
    "abstract": "Official website of Antek Automation, an AI automation agency in the UK.",
    "description": "Antek Automation deploys AI chatbots, voice agents, and workflow automation that work 24/7 to capture leads, book appointments, and grow revenue for businesses across hospitality, professional services, healthcare, and retail by reducing missed calls, slow responses, and administrative burden.",
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "https://www.antekautomation.com/#webpage"
    },
    "accessMode": ["textual", "visual"],
    "inLanguage": "en-GB",
    "speakable": {
      "@type": "SpeakableSpecification",
      "cssSelector": [".hero-description", ".snippet-bait", "h1"]
    },
    "keywords": [
      "AI automation agency UK",
      "AI voice agents",
      "AI phone answering service",
      "AI chatbots for businesses",
      "appointment booking automation",
      "lead capture automation",
      "workflow automation",
      "customer support automation",
      "AI receptionist",
      "AI for restaurants",
      "AI for professional services",
      "AI for healthcare clinics",
      "AI for retail businesses",
      "AI for consultancies",
      "Certified Retell Gold Partner"
    ],
    "image": {
      "@type": "ImageObject",
      "@id": "https://www.antekautomation.com/#logo",
      "url": "https://www.antekautomation.com/logo.svg",
      "contentUrl": "https://www.antekautomation.com/logo.svg",
      "description": "Antek Company Logo",
      "name": "Antek Automation Logo"
    },
    "isPartOf": {
      "@type": "WebSite",
      "@id": "https://www.antekautomation.com/#website",
      "url": "https://www.antekautomation.com/",
      "name": "Antek Automation",
      "inLanguage": "en-GB",
      "publisher": { "@id": "https://www.antekautomation.com/#organization" },
      "potentialAction": {
        "@type": "SearchAction",
        "target": {
          "@type": "EntryPoint",
          "urlTemplate": "https://www.antekautomation.com/?q={search_term_string}"
        },
        "query-input": "required name=search_term_string"
      }
    },
    "mainEntity": {
      "@type": ["Organization", "LocalBusiness"],
      "@id": "https://www.antekautomation.com/#organization",
      "mainEntityOfPage": { "@type": "WebPage", "@id": "https://www.antekautomation.com/#webpage" },
      // AggregateRating from real GBP reviews (src/data/reviews.json) — only
      // emitted when there are reviews, so it never ships a fake/zero rating.
      ...(reviewsData.reviewCountTotal > 0
        ? {
            "aggregateRating": {
              "@type": "AggregateRating",
              "ratingValue": reviewsData.ratingAverageTotal,
              "reviewCount": reviewsData.reviewCountTotal,
              "bestRating": 5,
              "worstRating": 1
            }
          }
        : {}),
      "image": {
        "@type": "ImageObject",
        "url": "https://www.antekautomation.com/logo.svg",
        "contentUrl": "https://www.antekautomation.com/logo.svg"
      },
      "logo": {
        "@type": "ImageObject",
        "url": "https://www.antekautomation.com/logo.svg",
        "contentUrl": "https://www.antekautomation.com/logo.svg"
      },
      "name": "Antek Automation",
      "alternateName": ["Antek AI Automation"],
      "identifier": [
        {
          "@type": "PropertyValue",
          "propertyID": "DUNS",
          "value": "235593033"
        },
        {
          "@type": "PropertyValue",
          "propertyID": "ICO",
          "name": "UK Information Commissioner's Office Registration",
          "value": "ZC133436",
          "url": "https://ico.org.uk/ESDWebPages/Entry/ZC133436"
        }
      ],
      "url": "https://www.antekautomation.com/",
      "description": "Antek Automation is a UK-based AI automation company specialising in AI voice agents, chatbots, n8n workflow automation, and Generative Engine Optimisation (GEO). Based in Andover, Hampshire, we help UK SMBs automate calls, leads, and workflows. Transparent pricing, no offshore handoffs, and Certified Retell Gold Partner status.",
      "email": "hello@antekautomation.com",
      "telephone": "+44-3330-389960",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Chantry House, 38 Chantry Way",
        "addressLocality": "Andover",
        "addressRegion": "Hampshire",
        "postalCode": "SP10 1LZ",
        "addressCountry": "GB"
      },
      "contactPoint": [
        {
          "@type": "ContactPoint",
          "contactType": "sales",
          "telephone": "+44-3330-389960",
          "email": "hello@antekautomation.com",
          "availableLanguage": ["en-GB"],
          "areaServed": "GB"
        }
      ],
      "priceRange": "From \u00a357/mo",
      "openingHoursSpecification": [
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday"
          ],
          "opens": "08:00",
          "closes": "18:00"
        }
      ],
      "potentialAction": {
        "@type": "ScheduleAction",
        "name": "Book a 30-Minute AI Automation Strategy Call",
        "target": {
          "@type": "EntryPoint",
          "urlTemplate": "https://cal.com/antek-automation/30min",
          "actionPlatform": [
            "http://schema.org/DesktopWebPlatform",
            "http://schema.org/MobileWebPlatform"
          ]
        },
        "result": {
          "@type": "Service",
          "name": "AI Automation Consultation",
          "serviceType": "Automation Strategy"
        }
      },
      "hasMap": "https://www.google.com/maps?q=51.20919060, -1.48037770",
      "areaServed": [
        {
          "@type": "GeoCircle",
          "geoMidpoint": {
            "@type": "GeoCoordinates",
            "latitude": 51.2091906,
            "longitude": -1.4803777
          },
          "geoRadius": "60000",
          "description": "Hampshire service area centred on the Andover HQ",
          "address": {
            "@type": "PostalAddress",
            "addressLocality": "Andover",
            "addressRegion": "Hampshire",
            "postalCode": [
              "SP10", "SP11",
              "RG21", "RG22", "RG23", "RG24", "RG25", "RG26", "RG27", "RG28", "RG29",
              "SO21", "SO22", "SO23",
              "SO14", "SO15", "SO16", "SO17", "SO18", "SO19", "SO30", "SO31", "SO32", "SO40", "SO50",
              "PO1", "PO2", "PO3", "PO4", "PO5", "PO6",
              "PO12", "PO13", "PO14", "PO15", "PO16", "PO17",
              "GU11", "GU12", "GU14", "GU31", "GU32", "GU51", "GU52"
            ],
            "addressCountry": "GB"
          }
        },
        {
          "@type": "AdministrativeArea",
          "name": "Hampshire",
          "sameAs": "https://en.wikipedia.org/wiki/Hampshire",
          "containedInPlace": {
            "@type": "Country",
            "name": "United Kingdom"
          }
        },
        {
          "@type": "Country",
          "name": "United Kingdom",
          "sameAs": "https://en.wikipedia.org/wiki/United_Kingdom"
        }
      ],
      "knowsAbout": [
        "AI chatbots",
        "Voice AI",
        "Conversational AI",
        "Lead qualification",
        "Appointment booking",
        "Workflow automation",
        "Business process automation",
        "Generative Engine Optimisation (GEO)",
        "AI search visibility"
      ],
      "sameAs": [
        "https://x.com/AntekAutomation",
        "https://www.youtube.com/@AntekAutomation",
        "https://www.linkedin.com/company/antek-automation",
        "https://www.facebook.com/people/Antek-Automation-Intelligent-Voice-Ai-Chat-Agents/61587195202811/",
        "https://www.instagram.com/antekautomation/",
        "https://www.retellai.com/partner/antek-automation",
        "https://www.crunchbase.com/organization/antek-automation",
        "https://www.google.com/search?kgmid=/g/11yt2ybv_c",
        "https://www.google.com/maps?cid=17451278745729112685",
        "https://local.google.com/place?id=17451278745729112685&use=srp",
        "https://about.me/andynorman",
        "https://www.upwork.com/freelancers/antekautomation",
        "https://clutch.co/profile/antek-automation"
      ],
      "founder": {
        "@type": "Person",
        "@id": "https://www.antekautomation.com/#founder",
        "name": "Andy Norman",
        "sameAs": [
          "https://www.linkedin.com/in/andy-norman-ab78443a1",
          "https://about.me/andynorman"
        ]
      },
      "subOrganization": productOrganizations,
      "hasCredential": {
        "@type": "EducationalOccupationalCredential",
        "credentialCategory": "certification",
        "name": "Certified Retell Gold Partner"
      },
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "@id": "https://www.antekautomation.com/#services",
        "name": "Antek Automation Services",
        "itemListElement": [
          {
            "@type": "Offer",
            "@id": "https://www.antekautomation.com/#offer-ai-chatbots",
            "url": "https://www.antekautomation.com/services/ai-chatbots",
            "itemOffered": {
              "@type": "Service",
              "@id": "https://www.antekautomation.com/#service-ai-chatbots",
              "name": "AI Chatbots",
              "description": "Website chat that qualifies leads, answers FAQs, and books appointments instantly while you focus on delivering service.",
              "serviceType": "AI chatbot deployment and website chat automation",
              "provider": { "@id": "https://www.antekautomation.com/#organization" },
              "areaServed": "GB",
              "audience": { "@type": "BusinessAudience", "name": "UK businesses" },
              "hasOfferCatalog": {
                "@type": "OfferCatalog",
                "name": "AI Chatbot Pricing",
                "itemListElement": [
                  { "@type": "Offer", "name": "AI Chatbot Setup", "price": "297", "priceCurrency": "GBP", "priceSpecification": { "@type": "UnitPriceSpecification", "price": "297", "priceCurrency": "GBP", "unitText": "one-time" } },
                  { "@type": "Offer", "name": "AI Chatbot Subscription", "price": "57", "priceCurrency": "GBP", "priceSpecification": { "@type": "UnitPriceSpecification", "price": "57", "priceCurrency": "GBP", "unitText": "month", "billingIncrement": 1, "billingDuration": { "@type": "QuantitativeValue", "value": 1, "unitCode": "MON" } } }
                ]
              },
              "category": [
                {
                  "@type": "DefinedTerm",
                  "@id": "https://www.antekautomation.com/#term-artificial-intelligence",
                  "name": "Artificial intelligence",
                  "alternateName": ["AI"],
                  "url": "https://en.wikipedia.org/wiki/Artificial_intelligence",
                  "sameAs": ["https://en.wikipedia.org/wiki/Artificial_intelligence"],
                  "inDefinedTermSet": {
                    "@type": "DefinedTermSet",
                    "name": "Wikipedia",
                    "url": "https://en.wikipedia.org/"
                  }
                },
                {
                  "@type": "DefinedTerm",
                  "@id": "https://www.antekautomation.com/#term-conversational-ai",
                  "name": "Conversational AI",
                  "alternateName": ["Dialogue system"],
                  "url": "https://en.wikipedia.org/wiki/Dialogue_system",
                  "sameAs": ["https://en.wikipedia.org/wiki/Dialogue_system"],
                  "inDefinedTermSet": {
                    "@type": "DefinedTermSet",
                    "name": "Wikipedia",
                    "url": "https://en.wikipedia.org/"
                  }
                }
              ]
            }
          },
          {
            "@type": "Offer",
            "@id": "https://www.antekautomation.com/#offer-voice-ai",
            "url": "https://www.antekautomation.com/services/ai-voice-assistants",
            "itemOffered": {
              "@type": "Service",
              "@id": "https://www.antekautomation.com/#service-voice-ai",
              "name": "AI Voice Agents",
              "description": "Phone agents that answer calls, take bookings, and handle customer questions with natural conversation 24/7.",
              "serviceType": "AI voice agent call handling and booking automation",
              "provider": { "@id": "https://www.antekautomation.com/#organization" },
              "areaServed": "GB",
              "audience": { "@type": "BusinessAudience", "name": "UK businesses" },
              "hasOfferCatalog": {
                "@type": "OfferCatalog",
                "name": "AI Voice Agent Pricing",
                "itemListElement": [
                  { "@type": "Offer", "name": "AI Voice Agent Setup", "price": "497", "priceCurrency": "GBP", "priceSpecification": { "@type": "UnitPriceSpecification", "price": "497", "priceCurrency": "GBP", "unitText": "one-time" } },
                  { "@type": "Offer", "name": "AI Voice Agent Retainer", "price": "97", "priceCurrency": "GBP", "priceSpecification": { "@type": "UnitPriceSpecification", "price": "97", "priceCurrency": "GBP", "unitText": "month", "billingIncrement": 1, "billingDuration": { "@type": "QuantitativeValue", "value": 1, "unitCode": "MON" } } }
                ]
              },
              "category": [
                {
                  "@type": "DefinedTerm",
                  "@id": "https://www.antekautomation.com/#term-artificial-intelligence",
                  "name": "Artificial intelligence",
                  "alternateName": ["AI"],
                  "url": "https://en.wikipedia.org/wiki/Artificial_intelligence",
                  "sameAs": ["https://en.wikipedia.org/wiki/Artificial_intelligence"],
                  "inDefinedTermSet": {
                    "@type": "DefinedTermSet",
                    "name": "Wikipedia",
                    "url": "https://en.wikipedia.org/"
                  }
                },
                {
                  "@type": "DefinedTerm",
                  "@id": "https://www.antekautomation.com/#term-conversational-ai",
                  "name": "Conversational AI",
                  "alternateName": ["Dialogue system"],
                  "url": "https://en.wikipedia.org/wiki/Dialogue_system",
                  "sameAs": ["https://en.wikipedia.org/wiki/Dialogue_system"],
                  "inDefinedTermSet": {
                    "@type": "DefinedTermSet",
                    "name": "Wikipedia",
                    "url": "https://en.wikipedia.org/"
                  }
                },
                {
                  "@type": "DefinedTerm",
                  "@id": "https://www.antekautomation.com/#term-voice-agent",
                  "name": "Voice agent",
                  "alternateName": ["Virtual assistant", "Voice assistant"],
                  "url": "https://en.wikipedia.org/wiki/Virtual_assistant",
                  "sameAs": [
                    "https://en.wikipedia.org/wiki/Virtual_assistant",
                    "https://en.wikipedia.org/wiki/Voice_user_interface"
                  ],
                  "inDefinedTermSet": {
                    "@type": "DefinedTermSet",
                    "name": "Wikipedia",
                    "url": "https://en.wikipedia.org/"
                  }
                }
              ]
            }
          },
          {
            "@type": "Offer",
            "@id": "https://www.antekautomation.com/#offer-workflow-automation",
            "url": "https://www.antekautomation.com/services/workflow-automation",
            "itemOffered": {
              "@type": "Service",
              "@id": "https://www.antekautomation.com/#service-workflow-automation",
              "name": "Automation",
              "description": "Connect your tools and eliminate repetitive tasks. From scheduling to invoicing, let AI handle the busywork.",
              "serviceType": "Workflow automation and system integrations",
              "provider": { "@id": "https://www.antekautomation.com/#organization" },
              "areaServed": "GB",
              "audience": { "@type": "BusinessAudience", "name": "Service businesses" },
              "category": [
                {
                  "@type": "DefinedTerm",
                  "@id": "https://www.antekautomation.com/#term-business-process-automation",
                  "name": "Business process automation",
                  "alternateName": ["BPA"],
                  "url": "https://en.wikipedia.org/wiki/Business_process_automation",
                  "sameAs": ["https://en.wikipedia.org/wiki/Business_process_automation"],
                  "inDefinedTermSet": {
                    "@type": "DefinedTermSet",
                    "name": "Wikipedia",
                    "url": "https://en.wikipedia.org/"
                  }
                },
                {
                  "@type": "DefinedTerm",
                  "@id": "https://www.antekautomation.com/#term-robotic-process-automation",
                  "name": "Robotic process automation",
                  "alternateName": ["RPA"],
                  "url": "https://en.wikipedia.org/wiki/Robotic_process_automation",
                  "sameAs": ["https://en.wikipedia.org/wiki/Robotic_process_automation"],
                  "inDefinedTermSet": {
                    "@type": "DefinedTermSet",
                    "name": "Wikipedia",
                    "url": "https://en.wikipedia.org/"
                  }
                },
                {
                  "@type": "DefinedTerm",
                  "@id": "https://www.antekautomation.com/#term-workflow-management-system",
                  "name": "Workflow management system",
                  "url": "https://en.wikipedia.org/wiki/Workflow_management_system",
                  "sameAs": ["https://en.wikipedia.org/wiki/Workflow_management_system"],
                  "inDefinedTermSet": {
                    "@type": "DefinedTermSet",
                    "name": "Wikipedia",
                    "url": "https://en.wikipedia.org/"
                  }
                }
              ],
              "hasOfferCatalog": {
                "@type": "OfferCatalog",
                "name": "Workflow Automation Pricing",
                "itemListElement": [
                  { "@type": "Offer", "name": "Workflow Automation Project", "description": "One-off project, from", "price": "250", "priceCurrency": "GBP", "priceSpecification": { "@type": "UnitPriceSpecification", "price": "250", "priceCurrency": "GBP", "unitText": "one-time" } }
                ]
              }
            }
          },
          {
            "@type": "Offer",
            "@id": "https://www.antekautomation.com/#offer-geo",
            "url": "https://www.antekautomation.com/services/geo-audit",
            "itemOffered": {
              "@type": "Service",
              "@id": "https://www.antekautomation.com/#service-geo",
              "name": "Generative Engine Optimisation (GEO)",
              "description": "Make sure AI search engines like ChatGPT, Perplexity and Google's AI Overviews recommend your business. Audit, fix and stay visible in AI-generated answers.",
              "serviceType": "Generative Engine Optimisation",
              "provider": { "@id": "https://www.antekautomation.com/#organization" },
              "areaServed": "GB",
              "audience": { "@type": "BusinessAudience", "name": "UK businesses" },
              "category": [
                {
                  "@type": "DefinedTerm",
                  "@id": "https://www.antekautomation.com/#term-geo",
                  "name": "Generative engine optimization",
                  "alternateName": ["GEO", "Generative Engine Optimisation"],
                  "url": "https://en.wikipedia.org/wiki/Generative_engine_optimization",
                  "sameAs": ["https://en.wikipedia.org/wiki/Generative_engine_optimization"],
                  "inDefinedTermSet": {
                    "@type": "DefinedTermSet",
                    "name": "Wikipedia",
                    "url": "https://en.wikipedia.org/"
                  }
                },
                {
                  "@type": "DefinedTerm",
                  "@id": "https://www.antekautomation.com/#term-generative-ai",
                  "name": "Generative artificial intelligence",
                  "alternateName": ["Generative AI"],
                  "url": "https://en.wikipedia.org/wiki/Generative_artificial_intelligence",
                  "sameAs": ["https://en.wikipedia.org/wiki/Generative_artificial_intelligence"],
                  "inDefinedTermSet": {
                    "@type": "DefinedTermSet",
                    "name": "Wikipedia",
                    "url": "https://en.wikipedia.org/"
                  }
                },
                {
                  "@type": "DefinedTerm",
                  "@id": "https://www.antekautomation.com/#term-seo",
                  "name": "Search engine optimization",
                  "alternateName": ["SEO"],
                  "url": "https://en.wikipedia.org/wiki/Search_engine_optimization",
                  "sameAs": ["https://en.wikipedia.org/wiki/Search_engine_optimization"],
                  "inDefinedTermSet": {
                    "@type": "DefinedTermSet",
                    "name": "Wikipedia",
                    "url": "https://en.wikipedia.org/"
                  }
                }
              ],
              "hasOfferCatalog": {
                "@type": "OfferCatalog",
                "name": "GEO Pricing",
                "itemListElement": [
                  { "@type": "Offer", "name": "Free AI Visibility Check", "price": "0", "priceCurrency": "GBP" },
                  { "@type": "Offer", "name": "Quick Check", "description": "Entry-level GEO audit", "price": String(PRICES.geo.quickCheck), "priceCurrency": "GBP", "priceSpecification": { "@type": "UnitPriceSpecification", "price": String(PRICES.geo.quickCheck), "priceCurrency": "GBP", "unitText": "one-time" } },
                  { "@type": "Offer", "name": "Full Audit", "price": String(PRICES.geo.fullAudit), "priceCurrency": "GBP", "priceSpecification": { "@type": "UnitPriceSpecification", "price": String(PRICES.geo.fullAudit), "priceCurrency": "GBP", "unitText": "one-time" } },
                  { "@type": "AggregateOffer", "name": "Audit + Fix", "lowPrice": String(PRICES.geo.auditFixFrom), "priceCurrency": "GBP", "offerCount": "1" },
                  { "@type": "Offer", "name": "Monthly GEO Retainer", "description": `${PRICES.geo.retainerMinimumMonths}-month foundation period, then rolling monthly`, "price": String(PRICES.geo.retainerFrom), "priceCurrency": "GBP", "priceSpecification": { "@type": "UnitPriceSpecification", "price": String(PRICES.geo.retainerFrom), "priceCurrency": "GBP", "unitText": "MONTH" } }
                ]
              }
            }
          }
        ]
      }
    },
    "hasPart": [
      {
        "@type": "Article",
        "@id": "https://www.antekautomation.com/#article",
        "headline": "Antek Automation | AI Automation Agency UK",
        "alternativeHeadline": "AI That Works for Your Business",
        "description": "Antek Automation deploys AI chatbots, voice agents, and workflow automation that work 24/7 to capture leads, book appointments, and grow revenue.",
        "author": { "@type": "Organization", "@id": "https://www.antekautomation.com/#organization" },
        "publisher": { "@type": "Organization", "@id": "https://www.antekautomation.com/#organization" },
        "datePublished": "2025-09-30T05:31:48-05:00",
        "dateModified": "2025-10-18T11:36:01-06:00",
        "inLanguage": "en-GB",
        "image": { "@id": "https://www.antekautomation.com/#logo" },
        "mainEntityOfPage": { "@type": "WebPage", "@id": "https://www.antekautomation.com/#webpage" },
        "keywords": [
          "ai chatbots",
          "voice ai",
          "ai phone agents",
          "AI automation agency UK",
          "AI voice agents",
          "AI phone answering service",
          "AI chatbots for service businesses",
          "appointment booking automation",
          "lead capture automation",
          "workflow automation",
          "customer support automation",
          "AI receptionist"
        ],
        "articleBody": "Stop losing customers to missed calls and slow responses. Antek Automation deploys AI chatbots, voice agents, and workflow automation that work 24/7 to capture leads, book appointments, and grow your revenue. The problem we solve includes missed opportunities, slow response times, administrative burden, and limited availability. Industries served include tradespeople, cleaning, professional services, and beauty. Ready to automate your business? Book a free consultation and discover how AI can transform your service business."
      },
      {
        "@type": "HowTo",
        "@id": "https://www.antekautomation.com/#how-it-works",
        "name": "How It Works",
        "description": "From setup to success in three steps: discovery call, custom setup, and launch & grow.",
        "inLanguage": "en-GB",
        "step": [
          {"@type": "HowToStep", "position": 1, "name": "Discovery Call", "text": "We learn about your business, customers, and processes. Takes 30 minutes. Zero commitment required."},
          {"@type": "HowToStep", "position": 2, "name": "Custom Setup", "text": "We build and train your AI agents on your services, pricing, and availability. Ready in 1-2 weeks."},
          {"@type": "HowToStep", "position": 3, "name": "Launch & Grow", "text": "Your AI starts working immediately. We monitor, optimise, and help you scale as you grow."}
        ]
      },
      {
        "@type": "WebPageElement",
        "@id": "https://www.antekautomation.com/#industries-section",
        "name": "Industries We Serve",
        "inLanguage": "en-GB",
        "isPartOf": { "@id": "https://www.antekautomation.com/#webpage" },
        "mainEntity": {
          "@type": "ItemList",
          "@id": "https://www.antekautomation.com/#industries",
          "name": "Industries We Serve",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Tradespeople", "description": "Plumbers, electricians, builders who need 24/7 call handling" },
            { "@type": "ListItem", "position": 2, "name": "Cleaning", "description": "Residential and commercial cleaning services" },
            { "@type": "ListItem", "position": 3, "name": "Professional", "description": "Consultants, accountants, legal services" },
            { "@type": "ListItem", "position": 4, "name": "Beauty", "description": "Salons, spas, wellness centers" }
          ]
        }
      }
    ],
    "citation": [
      {
        "@type": "WebPage",
        "headline": "Antek Automation Achieves Certified Retell AI Partnership Status, Expanding Advanced Voice AI Solutions for UK Service Businesses",
        "url": "https://www.digitaljournal.com/pr/news/indnewswire/antek-automation-achieves-certified-retell-1650888160.html",
        "creator": { "@type": "Organization", "name": "Digital Journal", "url": "https://www.digitaljournal.com/" }
      },
      {
        "@type": "WebPage",
        "headline": "About Antek Automation",
        "url": "https://www.retellai.com/partner/antek-automation",
        "creator": { "@type": "Organization", "name": "Retell AI", "url": "https://www.retellai.com/"}
      },
      {
        "@type": "WebPage",
        "headline": "Antek Automation",
        "url": "https://www.crunchbase.com/organization/antek-automation",
        "creator": { "@type": "Organization", "name": "Crunchbase", "url": "https://www.crunchbase.com/"}
      },
      {
        "@type": "WebPage",
        "headline": "Antek Automation Retell AI Voice Partnership",
        "url": "https://www.slideshare.net/slideshow/antek-automation-retell-ai-voice-partnership/285139851",
        "creator": { "@type": "Organization", "name": "SlideShare", "url": "https://www.slideshare.net/" }
      },
      {
        "@type": "WebPage",
        "headline": "Antek Automation",
        "url": "https://directory.cambridge-news.co.uk/search/andover/automated-gates-manufacturer",
        "creator": { "@type": "Organization", "name": "CAMBRIDGEnews", "url": "https://www.cambridge-news.co.uk/" }
      },
      {
        "@type": "WebPage",
        "headline": "Antek Automation",
        "url": "https://www.click4homeservices.com/38-chantry-way-andover-sp10-1lz/sample-category/antek-automation",
        "creator": { "@type": "Organization", "name": "CLICK4HOMESERVICES", "url": "https://www.click4homeservices.com/" }
      },
      {
        "@type": "WebPage",
        "headline": "Antek Automation, Andover",
        "url": "https://www.yell.com/biz/antek-automation-andover-11003297/",
        "creator": { "@type": "Organization", "name": "Yell", "url": "https://www.yell.com/" }
      },
      {
        "@type": "WebPage",
        "headline": "Antek Automation",
        "url": "https://www.semfirms.com/profile/antek-automation",
        "creator": { "@type": "Organization", "name": "SEMfirms", "url": "https://www.semfirms.com/" }
      },
      {
        "@type": "WebPage",
        "headline": "Antek Automation Achieves Certified Retell AI Partnership Status, Expanding Advanced Voice AI Solutions for UK Service Businesses",
        "url": "https://lifestyle.middletownlifemagazine.com/story/214412/antek-automation-achieves-certified-retell-ai-partnership-status-expanding-advanced-voice-ai-solutions-for-uk-service-businesses/",
        "creator": { "@type": "Organization", "name": "Middletown Life", "url": "https://lifestyle.middletownlifemagazine.com/"}
      }
    ]
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://www.antekautomation.com/"
      }
    ]
  };

  const workflowAutomationServiceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://www.antekautomation.com/#service-n8n-workflow",
    "name": "n8n Workflow Automation",
    "description": "Self-hosted n8n workflow automation for UK businesses \u2014 no per-task fees, full data ownership, and custom integrations with your existing tools.",
    "provider": { "@id": "https://www.antekautomation.com/#organization" },
    "serviceType": "Workflow Automation",
    "areaServed": {
      "@type": "Country",
      "name": "United Kingdom"
    }
  };

  // Top-level FAQPage so validators/engines surface it (mirrors the visible FAQ section verbatim).
  const faqPageSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": "https://www.antekautomation.com/#faq",
    "isPartOf": { "@id": "https://www.antekautomation.com/#webpage" },
    "inLanguage": "en-GB",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What does Antek Automation do?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We build AI voice agents, website chatbots, workflow automation and GEO for UK businesses. Capture the leads you miss, cut the admin that eats your evenings, and get named when buyers ask AI search for a business like yours."
        }
      },
      {
        "@type": "Question",
        "name": "How much does it cost?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": `Voice agents from £${PRICES.receptionist.starter.monthly}/month, chatbots from £${PRICES.chatbot.monthly}/month, workflow automation projects from £${PRICES.workflow.from}, and GEO audits from £${PRICES.geo.quickCheck}. Setup fees are one-off and quoted up front. Monthly plans roll month to month with ${PRICES.noticeDays} days’ notice.`
        }
      },
      {
        "@type": "Question",
        "name": "How quickly can you go live?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Voice and chat products are usually live within 24 to 48 hours. Larger automation builds take one to two weeks, depending on the integrations involved."
        }
      },
      {
        "@type": "Question",
        "name": "Do I need to be in Hampshire?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "No. We’re based in Andover and happy to meet locally, but everything runs in the cloud. Most clients across the UK work with us entirely over video call and screen share."
        }
      },
      {
        "@type": "Question",
        "name": "Will callers know they’re talking to AI?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "About 1 in 20 do. The voice is natural and the agent handles routine calls end to end. When a conversation needs a human, it takes a message or routes it on. If automation isn’t right for the job, we tell you."
        }
      },
      {
        "@type": "Question",
        "name": "What is GEO and do I need it?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "GEO is Generative Engine Optimisation: making sure ChatGPT, Perplexity, Claude and Google’s AI Overviews recommend you instead of a competitor. If buyers ask AI for a business like yours and you’re not in the answer, you need it. We audit, fix and monitor."
        }
      },
      {
        "@type": "Question",
        "name": "Are you tied into a contract?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": CONTRACT_TERMS
        }
      }
    ]
  };

  return (
    <>
      <title>AI Automation Agency UK | AI Receptionist &amp; Automation</title>
      <meta name="description" content="Andover-based AI automation agency. AI voice agents, website chatbots, n8n workflow automation and GEO for UK businesses. Certified Retell Gold Partner." />
      <link rel="canonical" href="https://www.antekautomation.com/" />

      {/* Open Graph */}
      <meta property="og:title" content="AI Automation Agency UK | AI Receptionist &amp; Automation" />
      <meta property="og:description" content="Andover-based AI automation agency. AI voice agents, website chatbots, n8n workflow automation and GEO for UK businesses. Certified Retell Gold Partner." />
      <meta property="og:url" content="https://www.antekautomation.com/" />
      <meta property="og:type" content="website" />

      {/* Twitter Card */}
      <meta name="twitter:title" content="AI Automation Agency UK | AI Receptionist &amp; Automation" />
      <meta name="twitter:description" content="Andover-based AI automation agency. AI voice agents, website chatbots, n8n workflow automation and GEO for UK businesses. Certified Retell Gold Partner." />

      {/* JSON-LD: WebPage + Organization schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homePageSchema) }}
      />

      {/* JSON-LD: BreadcrumbList schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* JSON-LD: Service schema — n8n Workflow Automation (standalone; distinct from the org-catalog "Automation" service) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(workflowAutomationServiceSchema) }}
      />

      {/* JSON-LD: FAQPage schema (top-level; mirrors the visible FAQ section) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageSchema) }}
      />

    </>
  );
}
