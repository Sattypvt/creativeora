// ---------------------------------------------------------------------------
// CREATIVEORA — PORTFOLIO (DEMO CONCEPTS)
// All projects below are demonstration concepts, NOT completed client work.
//
// To replace demo media with real client work later:
//   1. Swap any `cover` / `gallery` URL with your own image URL (or a Supabase
//      Storage public URL).
//   2. For video, set `videoUrl` on a project to a direct .mp4 URL — a video
//      player then appears automatically in that project's detail view.
//   3. Update `title`, `summary`, `highlights` and `deliverables` to describe
//      the real project. Nothing else needs to change.
// ---------------------------------------------------------------------------

export type PortfolioProject = {
  slug: string;
  title: string;
  category: string;
  tagline: string;
  summary: string;
  cover: string;
  gallery: string[];
  highlights: string[];
  deliverables: string[];
  tags: string[];
  videoUrl?: string;
};

export const portfolioCategories = [
  'All',
  'Website Designs',
  'AI Creative',
  'Social Media',
];

export const portfolioProjects: PortfolioProject[] = [
  {
    slug: 'k16-gym-spa',
    title: 'K16 Gym & Spa',
    category: 'Website Designs',
    tagline: 'Premium fitness & wellness website concept',
    summary:
      'A bold membership-first website concept for a premium gym and spa brand — dark, energetic design with class schedules, trainer profiles, spa service menus and WhatsApp enquiry built into every section.',
    cover:
      'https://images.pexels.com/photos/6389516/pexels-photo-6389516.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    gallery: [
      'https://images.pexels.com/photos/13104546/pexels-photo-13104546.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/6186740/pexels-photo-6186740.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/4720794/pexels-photo-4720794.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    ],
    highlights: [
      'Separate gym and spa sections with their own pricing tables',
      'Class timetable with day-wise filtering',
      'Trainer and therapist profile cards',
      'WhatsApp membership enquiry on every screen',
    ],
    deliverables: ['Multi-page website design', 'Mobile layout', 'Pricing & timetable pages'],
    tags: ['Business Website', 'Membership', 'Booking CTA'],
  },
  {
    slug: 'restaurant',
    title: 'The Saffron Table',
    category: 'Website Designs',
    tagline: 'Modern restaurant website concept',
    summary:
      'An appetising restaurant concept with a digital menu, table reservation flow, photo-forward food gallery and Google Maps directions — designed to turn hungry searches into booked tables.',
    cover:
      'https://images.pexels.com/photos/31071253/pexels-photo-31071253.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    gallery: [
      'https://images.pexels.com/photos/1327393/pexels-photo-1327393.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/13328498/pexels-photo-13328498.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/10633476/pexels-photo-10633476.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    ],
    highlights: [
      'Digital menu with categories and dish photos',
      'Table reservation form with date & time',
      'One-tap call, directions and WhatsApp ordering',
      'Gallery section for food and ambience photography',
    ],
    deliverables: ['Restaurant website design', 'Digital menu layout', 'Reservation form flow'],
    tags: ['Restaurant Website', 'Digital Menu', 'Reservations'],
  },
  {
    slug: 'salon',
    title: 'Luxe Salon',
    category: 'Website Designs',
    tagline: 'Beauty & appointment booking website concept',
    summary:
      'An elegant salon concept with service price lists, stylist showcase and a simple appointment booking flow — so clients can book a chair from their phone in under a minute.',
    cover:
      'https://images.pexels.com/photos/3993308/pexels-photo-3993308.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    gallery: [
      'https://images.pexels.com/photos/3993307/pexels-photo-3993307.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/7020260/pexels-photo-7020260.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/3992850/pexels-photo-3992850.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    ],
    highlights: [
      'Service menu with clear price list sections',
      'Appointment booking form with service selection',
      'Before/after gallery layout',
      'Instagram-style gallery section ready for content',
    ],
    deliverables: ['Salon website design', 'Booking form flow', 'Price list layout'],
    tags: ['Salon Website', 'Booking Form', 'Price List'],
  },
  {
    slug: 'ecommerce-catalogue',
    title: 'UrbanCart Store',
    category: 'Website Designs',
    tagline: 'Product catalogue website concept',
    summary:
      'A clean e-commerce concept with product catalogue, cart and checkout, plus WhatsApp order notifications — built for local shops that want to start selling online quickly.',
    cover:
      'https://images.pexels.com/photos/6214155/pexels-photo-6214155.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    gallery: [
      'https://images.pexels.com/photos/6956889/pexels-photo-6956889.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/6527699/pexels-photo-6527699.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/7318906/pexels-photo-7318906.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    ],
    highlights: [
      'Category-based product catalogue with search',
      'Cart and checkout flow',
      'WhatsApp order confirmation for phone-first shoppers',
      'Offer banners and coupon strip sections',
    ],
    deliverables: ['Storefront design', 'Catalogue layout', 'Checkout flow'],
    tags: ['E-commerce', 'Catalogue', 'WhatsApp Orders'],
  },
  {
    slug: 'ai-product-ad',
    title: 'GlowSkin AI Advertisement',
    category: 'AI Creative',
    tagline: 'AI-generated product promotion concept',
    summary:
      'A cinematic 30-second product advertisement concept generated entirely with AI — studio-lit product shots, animated text overlays and a persuasive voice-over script, produced without a camera crew.',
    cover:
      'https://images.pexels.com/photos/29175402/pexels-photo-29175402.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    gallery: [
      'https://images.pexels.com/photos/12969358/pexels-photo-12969358.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/10722230/pexels-photo-10722230.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/8669634/pexels-photo-8669634.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    ],
    highlights: [
      'AI-generated cinematic product visuals',
      'Voice-over script and subtitle styling',
      'Vertical and square edits for every platform',
      ' Produced in days, not weeks',
    ],
    deliverables: ['30-second ad concept', 'Product visual set', 'Platform-ready formats'],
    tags: ['AI Video', 'Product Ad', 'Promotion'],
  },
  {
    slug: 'social-media-samples',
    title: 'Café Bloom Social Set',
    category: 'Social Media',
    tagline: 'Instagram posts and reels samples concept',
    summary:
      'A month-long social media creative set concept for a local café — feed posts, story designs and reel covers planned on a content calendar to keep the brand active and consistent.',
    cover:
      'https://images.pexels.com/photos/360438/pexels-photo-360438.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    gallery: [
      'https://images.pexels.com/photos/15406294/pexels-photo-15406294.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/38510552/pexels-photo-38510552.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/4549411/pexels-photo-4549411.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    ],
    highlights: [
      '12 feed post designs in a consistent visual style',
      '4 short reel edits with captions and trending audio',
      'Story templates for offers and daily specials',
      'Content calendar mapping every post for the month',
    ],
    deliverables: ['Post design set', 'Reel edit samples', 'Content calendar'],
    tags: ['Instagram', 'Reels', 'Content Calendar'],
  },
];
