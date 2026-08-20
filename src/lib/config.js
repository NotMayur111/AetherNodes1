// Central configuration for the AetherNodes platform.
export const DEMO_MODE = true;

export const BRAND = {
  name: 'AetherNodes',
  tagline: 'Premium Minecraft Hosting • Budget Price',
};

export const DISCORD_URL = 'https://discord.gg/zdnr9MCSk';

// Payment configuration — replace UPI_ID with the real UPI ID when ready.
export const UPI_ID = '[PLACEHOLDER_FOR_UPI_ID]';
export const QR_IMAGE_URL = 'https://media.base44.com/images/public/6a84a6d1a38341942c76063d/488bb1013_IMG_20260819_142702.jpg';

export const PANEL_URL = 'https://panel.aethernodes.site/';

export const LOGO_URL = 'https://media.base44.com/images/public/6a84a6d1a38341942c76063d/8a3e53793_IMG_20260819_185022.jpg';

export const PLANS = [
  {
    slug: 'dirt',
    name: 'Dirt Plan',
    ram: '2GB',
    cpu: '50%',
    storage: '8GB',
    price: 29,
    icon: 'Shovel',
    popular: false,
    features: ['2GB DDR4 RAM', '50% CPU', '8GB NVMe SSD', 'DDoS Protection', '24/7 Uptime', 'Discord Support'],
  },
  {
    slug: 'stone',
    name: 'Stone Plan',
    ram: '4GB',
    cpu: '80%',
    storage: '12GB',
    price: 59,
    icon: 'Box',
    popular: false,
    features: ['4GB DDR4 RAM', '80% CPU', '12GB NVMe SSD', 'DDoS Protection', '24/7 Uptime', 'Discord Support'],
  },
  {
    slug: 'iron',
    name: 'Iron Plan',
    ram: '6GB',
    cpu: '100%',
    storage: '20GB',
    price: 79,
    icon: 'Anvil',
    popular: false,
    features: ['6GB DDR4 RAM', '100% CPU', '20GB NVMe SSD', 'DDoS Protection', '24/7 Uptime', 'Discord Support'],
  },
  {
    slug: 'diamond',
    name: 'Diamond Plan',
    ram: '8GB',
    cpu: '150%',
    storage: '25GB',
    price: 119,
    icon: 'Gem',
    popular: false,
    features: ['8GB DDR4 RAM', '150% CPU', '25GB NVMe SSD', 'DDoS Protection', '24/7 Uptime', 'Priority Support'],
  },
  {
    slug: 'blaze',
    name: 'Blaze Plan',
    ram: '12GB',
    cpu: '200%',
    storage: '35GB',
    price: 179,
    icon: 'Flame',
    popular: false,
    features: ['12GB DDR4 RAM', '200% CPU', '35GB NVMe SSD', 'DDoS Protection', '24/7 Uptime', 'Priority Support'],
  },
  {
    slug: 'netherite',
    name: 'Netherite Plan',
    ram: '16GB',
    cpu: '280%',
    storage: '50GB',
    price: 239,
    icon: 'Shield',
    popular: true,
    features: ['16GB DDR4 RAM', '280% CPU', '50GB NVMe SSD', 'DDoS Protection', '24/7 Uptime', 'Priority Support', 'Free Subdomain'],
  },
  {
    slug: 'titan',
    name: 'Titan Plan',
    ram: '32GB',
    cpu: '400%',
    storage: '70GB',
    price: 339,
    icon: 'Crown',
    popular: false,
    features: ['32GB DDR4 RAM', '400% CPU', '70GB NVMe SSD', 'DDoS Protection', '24/7 Uptime', 'Priority Support', 'Free Subdomain'],
  },
  {
    slug: 'infinity',
    name: 'Infinity Plan',
    ram: '64GB',
    cpu: '600%',
    storage: '100GB',
    price: 799,
    icon: 'Infinity',
    popular: false,
    features: ['64GB DDR4 RAM', '600% CPU', '100GB NVMe SSD', 'DDoS Protection', '24/7 Uptime', 'Priority Support', 'Free Subdomain', 'Dedicated Resources'],
  },
];

export const getPlanBySlug = (slug) => PLANS.find((p) => p.slug === slug);

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Minecraft Hosting', to: '/minecraft' },
  { label: 'Plans', to: '/plans' },
  { label: 'Features', to: '/features' },
  { label: 'FAQ', to: '/faq' },
  { label: 'Support', to: '/support' },
];

export const FOOTER_LINKS = {
  Navigation: [
    { label: 'Home', to: '/' },
    { label: 'Minecraft Hosting', to: '/minecraft' },
    { label: 'Plans', to: '/plans' },
    { label: 'Features', to: '/features' },
    { label: 'FAQ', to: '/faq' },
    { label: 'Support', to: '/support' },
  ],
  Account: [
    { label: 'Login', to: '/login' },
    { label: 'Register', to: '/register' },
    { label: 'Dashboard', to: '/dashboard' },
  ],
};