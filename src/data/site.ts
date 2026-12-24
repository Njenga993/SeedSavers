// Contact details, links and navigation used across the site.
// Change them here once and every page updates.

export const PHONE_DISPLAY = '+254 712 451 777';
export const PHONE_LINK = 'tel:+254712451777';
export const EMAIL = 'info@seedsaverskenya.org';
export const ADDRESS = 'Diatomite, Off Nakuru – Nairobi Highway, Gilgil, Kenya';
export const POSTAL = 'P.O. Box 334 - 20116, Gilgil';
export const HOURS = 'Monday to Friday, 8am to 5pm EAT';

// CyberSource secure pay-by-link
export const DONATION_LINK =
  'https://ebc2.cybersource.com/ebc2/payByLink/pay/KQKnpAFnYJzmTZfmcSH0AbUbYPACHftJGffHAhOYRuEmGdP5fv9oV2mCo9MLB1ha';

export const REGISTER_URL = 'https://register.seedfoodculturetourism.org/';
export const SEED_EXCHANGE_URL = 'https://seedexchangekenya.org/';

export interface NavLinkItem {
  path: string;
  label: string;
  note?: string;
}

export interface NavGroup {
  label: string;
  path?: string;
  children?: NavLinkItem[];
}

export const NAV: NavGroup[] = [
  { label: 'Our Work', path: '/about' },
  {
    label: 'Programmes',
    children: [
      { path: '/CommunitySeedBankPlatform', label: 'Seed Bank Platform', note: '121+ community seed banks' },
      { path: '/SeedSchool', label: 'Seed School', note: 'Boot camps in Gilgil' },
      { path: '/incubation-program', label: 'Incubation', note: 'Support for food startups' },
      { path: '/volunteer', label: 'Volunteership', note: 'Work alongside farmers' },
    ],
  },
  {
    label: 'News & Resources',
    children: [
      { path: '/news-events', label: 'News & Events' },
      { path: '/resources', label: 'Resources', note: 'Manuals, policy briefs, reports' },
      { path: '/blog', label: 'Blog' },
    ],
  },
  { label: 'Contact', path: '/contact' },
];
