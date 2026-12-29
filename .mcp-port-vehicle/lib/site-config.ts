/**
 * Site Configuration & SEO Metadata Constants
 * vehiclebatteriesreplacementautoacrepairs - Abu Dhabi, UAE
 */

export function getSiteUrl(): string {
  const envUrl = process.env.NEXT_PUBLIC_SITE_URL || process.env.APP_URL;
  if (envUrl) {
    // Ensure protocol is included and strip trailing slashes
    const formatted = envUrl.startsWith('http://') || envUrl.startsWith('https://')
      ? envUrl
      : `https://${envUrl}`;
    return formatted.replace(/\/+$/, '');
  }
  return 'https://vehiclebatteriesreplacementautoacrepairs.com';
}

export const siteConfig = {
  name: 'vehiclebatteriesreplacementautoacrepairs',
  legalName: 'vehiclebatteriesreplacementautoacrepairs Abu Dhabi',
  shortName: 'Car Battery & Auto AC Abu Dhabi',
  title: 'vehiclebatteriesreplacementautoacrepairs Abu Dhabi | 24/7 Car Battery Replacement & Auto AC Repairs',
  titleTemplate: '%s | vehiclebatteriesreplacementautoacrepairs Abu Dhabi',
  description:
    'Need quick car battery replacement in Abu Dhabi? vehiclebatteriesreplacementautoacrepairs offers fast, 24/7 on-site battery replacement, jump starts, and auto AC repairs within 15–20 minutes with warranty.',
  url: getSiteUrl(),
  ogImage: '/opengraph-image',
  locale: 'en_AE',
  alternateLocale: 'ar_AE',
  themeColor: '#047857',
  backgroundColor: '#F0FDF4',
  category: 'Automotive Services',
  
  // Contact & Physical Location details based on website content
  contact: {
    phone: '0558436326',
    phoneInternational: '+971558436326',
    email: 'carbatteriesreplacementandauto@gmail.com',
    whatsapp: 'https://wa.me/971558436326',
    address: {
      streetAddress: 'Main Highway Road',
      addressLocality: 'Abu Dhabi',
      addressRegion: 'Abu Dhabi',
      postalCode: '00000',
      addressCountry: 'AE',
    },
    geo: {
      latitude: 24.4539,
      longitude: 54.3773,
    },
    openingHours: 'Mo,Tu,We,Th,Fr,Sa,Su 00:00-23:59',
    priceRange: '$$',
  },

  // Targeted technical SEO keywords
  keywords: [
    'car battery replacement Abu Dhabi',
    'roadside battery service Abu Dhabi',
    '24/7 car battery jump start Abu Dhabi',
    'emergency car battery replacement',
    'mobile car battery technician Abu Dhabi',
    'car AC repair Abu Dhabi',
    'car AC diagnostics and recharge Abu Dhabi',
    'Amaron car battery Abu Dhabi',
    'Varta battery replacement UAE',
    'ACDelco battery Abu Dhabi',
    'Bosch car battery Abu Dhabi',
    '20 point vehicle inspection Abu Dhabi',
    'car window tinting Abu Dhabi',
    'auto electrical diagnostics Abu Dhabi',
  ],

  // Core Service Offerings
  services: [
    {
      name: 'Car Battery Replacement',
      description: 'On-the-spot battery diagnostics and high-quality replacement with 1-3 year warranty across Abu Dhabi with 15-20 min arrival.',
      category: 'Automotive Battery Service',
    },
    {
      name: 'Car AC Service & Diagnostics',
      description: 'Comprehensive car air conditioning diagnostics, refrigerant recharge, leak detection, and compressor repair in Abu Dhabi.',
      category: 'Automotive AC Service',
    },
    {
      name: 'Emergency Jump Start & Roadside Assistance',
      description: '24/7 fast response mobile roadside jump start and battery diagnostics anywhere in Abu Dhabi.',
      category: 'Roadside Assistance',
    },
    {
      name: 'Car Accessories Service',
      description: 'Professional automotive accessories and electrical system installation for all vehicle makes.',
      category: 'Automotive Accessories',
    },
    {
      name: 'Car Window Tinting',
      description: 'High-grade thermal heat rejection and UV blocking window tinting for Abu Dhabi weather.',
      category: 'Automotive Tinting',
    },
    {
      name: 'Car Engine Care & Maintenance',
      description: 'Comprehensive oil changes, electrical system diagnostics, belt replacements, and engine tuning.',
      category: 'Automotive Repair',
    },
  ],

  // Social & Webmaster verification keys
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
    bing: process.env.NEXT_PUBLIC_BING_VERIFICATION,
    yandex: process.env.NEXT_PUBLIC_YANDEX_VERIFICATION,
  },
};

