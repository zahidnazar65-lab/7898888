import { useEffect } from 'react';
import { faqs } from '@/lib/faqs';
import { getSchemeGuide, schemeGuides } from '@/lib/schemeGuides';

const SITE_NAME = 'پاکستان مالی امداد اسکیم';
const JSON_LD_ID = 'seo-jsonld';

interface PageSeo {
  title: string;
  description: string;
  noindex?: boolean;
  jsonLd?: Record<string, unknown>[];
}

function breadcrumbs(origin: string, items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: `${origin}${item.path}`,
    })),
  };
}

function getPageSeo(path: string, origin: string): PageSeo {
  const schemeSlug = path.startsWith('/schemes/') ? path.slice('/schemes/'.length) : null;
  const guide = schemeSlug ? getSchemeGuide(schemeSlug) : undefined;

  if (guide) {
    return {
      title: `${guide.title} | Eligibility, Documents & Official Links`,
      description: guide.summary,
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: guide.title,
          description: guide.summary,
          url: `${origin}${path}`,
          inLanguage: 'ur',
          about: 'Pakistan Government Schemes',
        },
        breadcrumbs(origin, [
          { name: 'Home', path: '/' },
          { name: 'Schemes', path: '/schemes' },
          { name: guide.title, path },
        ]),
      ],
    };
  }

  if (path.startsWith('/admin')) {
    return { title: `ایڈمن | ${SITE_NAME}`, description: 'ایڈمن پینل۔', noindex: true };
  }

  switch (path) {
    case '/':
      return {
        title: `Pakistan Government Schemes & Financial Assistance | ${SITE_NAME}`,
        description:
          'Pakistan Government Schemes, Punjab Financial Assistance and BISP Latest Updates in one place. An independent information platform, not an official government website.',
        jsonLd: [
          {
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            name: SITE_NAME,
            url: `${origin}/`,
            description: 'Independent information platform for Pakistan financial assistance and government schemes.',
            inLanguage: 'ur',
          },
          {
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: SITE_NAME,
            url: `${origin}/`,
            description: 'Independent information platform. Not an official government website.',
          },
        ],
      };
    case '/schemes':
      return {
        title: `Pakistan Government Schemes & Punjab Financial Assistance | ${SITE_NAME}`,
        description:
          'Guides to Pakistan government schemes and Punjab financial assistance: eligibility, required documents, application steps and official source links.',
        jsonLd: [
          breadcrumbs(origin, [
            { name: 'Home', path: '/' },
            { name: 'Schemes', path: '/schemes' },
          ]),
          {
            '@context': 'https://schema.org',
            '@type': 'ItemList',
            itemListElement: schemeGuides.map((g, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              name: g.title,
              url: `${origin}/schemes/${g.slug}`,
            })),
          },
        ],
      };
    case '/new-schemes':
      return {
        title: `نئی سرکاری اسکیمیں 2026 | ${SITE_NAME}`,
        description:
          'پاکستان میں دستیاب سرکاری اسکیموں، مالی معاونت، سولر، کسانوں اور دیگر سرکاری پروگراموں کی معلومات ایک جگہ۔',
      };
    case '/apply':
      return {
        title: `Pakistan Financial Assistance Application | ${SITE_NAME}`,
        description: 'Apply online for Pakistan financial assistance. Simple form, no CNIC photo, OTP or PIN required.',
      };
    case '/status':
      return {
        title: `Check Application Status | ${SITE_NAME}`,
        description: 'Check the status of your financial assistance application using your registered mobile number.',
      };
    case '/about':
      return {
        title: `About Us | ${SITE_NAME}`,
        description:
          'About this independent information platform for Pakistan financial assistance. We are not an official government website.',
      };
    case '/contact':
      return {
        title: `Contact Us | ${SITE_NAME}`,
        description: 'Contact the Pakistan Financial Aid information platform for questions about schemes and applications.',
      };
    case '/faq':
      return {
        title: `FAQ: Pakistan Financial Assistance Questions | ${SITE_NAME}`,
        description: 'Answers to common questions about Pakistan financial assistance, applications, payments and privacy.',
        jsonLd: [
          {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: faqs.map((f) => ({
              '@type': 'Question',
              name: f.q,
              acceptedAnswer: { '@type': 'Answer', text: f.a },
            })),
          },
        ],
      };
    case '/privacy':
      return { title: `Privacy Policy | ${SITE_NAME}`, description: 'How this platform collects, uses and protects your information.' };
    case '/terms':
      return { title: `Terms & Conditions | ${SITE_NAME}`, description: 'Terms and conditions for using this independent information platform.' };
    case '/success':
      return { title: `Application Submitted | ${SITE_NAME}`, description: 'Your application has been received.', noindex: true };
    default:
      return { title: `صفحہ نہیں ملا | ${SITE_NAME}`, description: 'صفحہ نہیں ملا۔', noindex: true };
  }
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.content = content;
}

function upsertCanonical(href: string) {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.rel = 'canonical';
    document.head.appendChild(el);
  }
  el.href = href;
}

function applyJsonLd(items: Record<string, unknown>[] | undefined) {
  document.head.querySelector(`script#${JSON_LD_ID}`)?.remove();
  if (!items) return;
  const script = document.createElement('script');
  script.id = JSON_LD_ID;
  script.type = 'application/ld+json';
  script.text = JSON.stringify(items);
  document.head.appendChild(script);
}

export function useDocumentSeo(path: string) {
  useEffect(() => {
    const origin = window.location.origin;
    const url = `${origin}${path}`;
    const seo = getPageSeo(path, origin);

    document.title = seo.title;
    upsertMeta('name', 'description', seo.description);
    upsertMeta('name', 'robots', seo.noindex ? 'noindex, nofollow' : 'index, follow');
    upsertMeta('property', 'og:title', seo.title);
    upsertMeta('property', 'og:description', seo.description);
    upsertMeta('property', 'og:url', url);
    upsertMeta('name', 'twitter:title', seo.title);
    upsertMeta('name', 'twitter:description', seo.description);
    upsertCanonical(url);
    applyJsonLd(seo.jsonLd);
  }, [path]);
}
