// Facts used on more than one page. Change them here, then run: node _site/build.mjs
export const site = {
  url: 'https://basaito.com',
  email: 'contact@basaito.com',
  phone: '+91 97177 88984',
  phoneHref: '+919717788984',
  whatsapp: 'https://wa.me/919717788984',
  linkedin: 'https://www.linkedin.com/company/basaito',
  instagram: 'https://www.instagram.com/basaito.co',
  address: '3rd Floor, Tower A, Eleven Bay, Support Area, Medanta The Medicity, Sector 38, Gurugram, Haryana, 122001',
  // Calendly link for the growth audit. While this is empty, /contact shows the form only.
  bookingUrl: 'https://calendly.com/basaito/growth-audit',
  legalUpdated: '26 December 2026',
};

export const services = [
  { slug: 'performance-marketing', name: 'Performance Marketing',
    line: 'Paid campaigns on Meta, Google, YouTube and LinkedIn, built around what a customer is worth to you.',
    items: ['Meta Ads', 'Google Search and Shopping', 'YouTube', 'LinkedIn Ads', 'Tracking'] },
  { slug: 'social-creators', name: 'Social & Creators',
    line: 'Social channels, creators and user-generated content. The best of it becomes ads.',
    items: ['Social media management', 'Influencers', 'UGC'] },
  { slug: 'websites-apps-cro', name: 'Websites, Apps & CRO',
    line: 'Websites, landing pages, stores and apps, improved with real visitor data.',
    items: ['Websites', 'Landing pages', 'Stores', 'Apps', 'Conversion work'] },
  { slug: 'seo-ai-search', name: 'SEO & AI Search',
    line: 'Get found on Google and in AI answers, without paying for each click.',
    items: ['Technical SEO', 'Content', 'AI answer visibility'] },
];

// The ranges approved in the Basaito Master Brief. The form and /how-we-work both read them.
export const levels = [
  { id: 'launch', name: 'Launch', inr: '₹1 lakh to ₹5 lakh', usd: '$1,500 to $10,000',
    best: 'Brands proving their first paid channel',
    run: ['One main channel', 'Tracking set up properly', 'Creative tests', 'Key page fixes'] },
  { id: 'growth', name: 'Growth', inr: '₹5 lakh to ₹20 lakh', usd: '$10,000 to $50,000',
    best: 'Brands with sales that need to grow profitably',
    run: ['Two or more channels', 'Creators', 'Weekly tests', 'Ongoing conversion work'] },
  { id: 'scale', name: 'Scale', inr: 'Above ₹20 lakh', usd: 'Above $50,000',
    best: 'Established brands in several markets',
    run: ['The full Loop across all four services', 'Profit reporting', 'Tests that show what ads really added'] },
];
export const belowLaunch = { id: 'below', name: 'Below Launch', inr: 'Under ₹1 lakh', usd: 'Under $1,500' };
