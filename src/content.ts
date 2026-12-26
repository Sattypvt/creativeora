// ---------------------------------------------------------------------------
// CREATIVEORA — SITE CONTENT
// Every price, service, package and contact detail on the website lives here.
// Edit the values below and the whole site updates.
// ---------------------------------------------------------------------------

export const site = {
  name: 'Creativeora',
  tagline: 'We Build. We Create. We Grow.',
  email: 'Hellocreativeora@gmail.com',
  phoneDisplay: '+91 84939 44738',
  whatsappNumber: '918493944738',
};

export const WHATSAPP_DEFAULT_MESSAGE =
  "Hi Creativeora! I found your website and I'd like to discuss a project.";

export function whatsappLink(message: string = WHATSAPP_DEFAULT_MESSAGE) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const hero = {
  headline: 'YOUR BUSINESS DESERVES TO BE SEEN.',
  subheading:
    'We help businesses grow with powerful websites, creative content, social media and smart digital marketing.',
  intro: 'Your creative digital growth partner.',
};

export type Service = {
  id: string;
  title: string;
  description: string;
  benefits: string[];
  items: string[];
  image: string;
  icon: string;
};

export const services: Service[] = [
  {
    id: 'web-development',
    title: 'Website Development',
    description:
      'Fast, modern, mobile-friendly websites built with AI-assisted development — designed to turn visitors into customers, not just look pretty.',
    benefits: [
      'A professional online home that builds instant trust',
      'Loads fast and looks flawless on every device',
      'Built to convert visitors into enquiries and sales',
    ],
    items: [
      'AI-assisted website development',
      'Business websites',
      'Landing pages',
      'Portfolio websites',
      'E-commerce websites',
      'Website redesign',
      'Website maintenance',
    ],
    image:
      'https://images.pexels.com/photos/34803986/pexels-photo-34803986.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    icon: 'Globe',
  },
  {
    id: 'social-media',
    title: 'Social Media Management',
    description:
      'We run your Instagram and Facebook end to end — planning, creating and posting content that keeps your brand active, consistent and growing.',
    benefits: [
      'A consistent, professional presence without lifting a finger',
      'Content planned ahead so your pages never go quiet',
      'More visibility in your local area and niche',
    ],
    items: [
      'Instagram management',
      'Facebook management',
      'Content calendars',
      'Post creation',
      'Reels creation',
      'Profile optimisation',
      'Engagement strategy',
    ],
    image:
      'https://images.pexels.com/photos/15406294/pexels-photo-15406294.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    icon: 'Share2',
  },
  {
    id: 'video-editing',
    title: 'Video Editing & Content Creation',
    description:
      'Scroll-stopping reels, shorts and promotional videos — edited with sharp pacing, captions and sound design that make people watch to the end.',
    benefits: [
      'Grab attention in the first two seconds',
      'Look professional on Instagram, YouTube and WhatsApp',
      'One shoot becomes weeks of content',
    ],
    items: [
      'Instagram Reels',
      'YouTube Shorts',
      'Promotional videos',
      'Business advertisements',
      'Product videos',
      'Professional video editing',
    ],
    image:
      'https://images.pexels.com/photos/6253568/pexels-photo-6253568.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    icon: 'Clapperboard',
  },
  {
    id: 'ai-creative',
    title: 'AI Creative Services',
    description:
      'Next-generation AI tools that produce studio-quality videos, product shots and campaign visuals — at a fraction of the usual cost and time.',
    benefits: [
      'Big-agency quality without the big-agency price',
      'Launch campaigns in days, not weeks',
      'Unlimited creative possibilities for your brand',
    ],
    items: [
      'AI video generation',
      'AI advertisements',
      'AI image creation',
      'AI product photography',
      'AI promotional content',
      'Creative visual campaigns',
    ],
    image:
      'https://images.pexels.com/photos/7293745/pexels-photo-7293745.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    icon: 'Sparkles',
  },
  {
    id: 'seo-marketing',
    title: 'SEO & Digital Marketing',
    description:
      'Get found by people already searching for what you sell. We optimise your presence and run targeted campaigns that bring real enquiries.',
    benefits: [
      'Show up when local customers search on Google',
      'Ad spend directed at people ready to buy',
      'Clear reporting so you know what is working',
    ],
    items: [
      'Search engine optimisation',
      'Local SEO',
      'Google Business Profile optimisation',
      'Social media advertising',
      'Digital marketing campaigns',
      'Lead generation strategies',
    ],
    image:
      'https://images.pexels.com/photos/106344/pexels-photo-106344.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    icon: 'TrendingUp',
  },
  {
    id: 'branding',
    title: 'Branding & Business Growth',
    description:
      'Logos, identities and marketing creatives that make your business memorable — plus funnels and catalogues that turn attention into revenue.',
    benefits: [
      'A brand people recognise and remember',
      'Consistent look across web, print and social',
      'Assets ready for ads, menus, events and more',
    ],
    items: [
      'Logo design',
      'Brand identity',
      'Posters and banners',
      'Digital catalogues',
      'Marketing creatives',
      'Sales funnel setup',
    ],
    image:
      'https://images.pexels.com/photos/9594090/pexels-photo-9594090.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    icon: 'PenTool',
  },
];

export type PriceTier = {
  name: string;
  price: string;
  period?: string;
  blurb: string;
  includes: string[];
  excludes?: string[];
  featured?: boolean;
};

export const pricingGroups: { id: string; title: string; note: string; tiers: PriceTier[] }[] = [
  {
    id: 'websites',
    title: 'Website Development',
    note: 'One-time pricing',
    tiers: [
      {
        name: 'One-Page Website',
        price: '₹2,499',
        blurb: 'A clean single-page site to put your business on the map.',
        includes: ['Mobile-responsive design', 'WhatsApp & call buttons', 'Contact form', 'Basic on-page SEO', 'Delivery in 3–5 days'],
        excludes: ['Domain & hosting costs', 'Ongoing maintenance'],
      },
      {
        name: 'Basic Business Website',
        price: '₹4,999',
        blurb: 'Up to 5 pages for shops and small service businesses.',
        includes: ['Up to 5 pages', 'Gallery / menu section', 'Google Maps integration', 'WhatsApp integration', 'Basic SEO setup'],
        excludes: ['Domain & hosting costs', 'E-commerce features'],
      },
      {
        name: 'Professional Website',
        price: '₹7,999',
        blurb: 'A polished multi-page site with blog and lead capture.',
        includes: ['Up to 10 pages', 'Blog or news section', 'Lead capture forms', 'Speed optimisation', 'Social media integration'],
        excludes: ['Domain & hosting costs', 'E-commerce features'],
      },
      {
        name: 'Advanced Website',
        price: '₹12,999',
        blurb: 'Custom design with booking, payments or member areas.',
        includes: ['Custom design & animations', 'Booking or appointment system', 'Payment gateway setup', 'Advanced SEO', '30 days free support'],
        excludes: ['Domain & hosting costs', 'Third-party software fees'],
      },
      {
        name: 'E-commerce Website',
        price: '₹14,999',
        blurb: 'A complete online store to sell your products.',
        includes: ['Product catalogue setup', 'Cart & checkout', 'Payment gateway integration', 'Order notifications', 'Training for managing your store'],
        excludes: ['Domain & hosting costs', 'Payment gateway fees'],
        featured: true,
      },
    ],
  },
  {
    id: 'social',
    title: 'Social Media Management',
    note: 'Monthly plans',
    tiers: [
      {
        name: 'Starter',
        price: '₹1,499',
        period: '/month',
        blurb: 'Keep your pages active and professional.',
        includes: ['8 posts per month', 'Monthly content calendar', 'Basic hashtag research', 'Profile optimisation'],
        excludes: ['Reels & video editing', 'Paid ads management'],
      },
      {
        name: 'Growth',
        price: '₹2,999',
        period: '/month',
        blurb: 'Consistent content plus reels for steady growth.',
        includes: ['12 posts per month', '4 reels per month', 'Content calendar', 'Story design', 'Monthly performance summary'],
        excludes: ['Paid ads management'],
        featured: true,
      },
      {
        name: 'Premium',
        price: '₹4,999',
        period: '/month',
        blurb: 'Full-service management for serious growth.',
        includes: ['20 posts per month', '8 reels per month', 'Full profile management', 'Engagement handling', 'Detailed monthly report'],
        excludes: ['Paid ads budget'],
      },
    ],
  },
  {
    id: 'video',
    title: 'Video Editing',
    note: 'Per-project pricing',
    tiers: [
      {
        name: 'Basic Reel',
        price: '₹299',
        blurb: 'Clean, catchy editing for short-form content.',
        includes: ['Up to 60 seconds', 'Trending transitions', 'Captions & subtitles', '1 revision'],
        excludes: ['Custom motion graphics'],
      },
      {
        name: 'Advanced Reel',
        price: '₹599',
        blurb: 'High-impact reels with effects and sound design.',
        includes: ['Up to 90 seconds', 'Custom effects & overlays', 'Sound design & music', 'Text animations', '2 revisions'],
        excludes: ['Filming / shoot services'],
      },
      {
        name: 'Promotional Video',
        price: '₹999',
        blurb: 'A polished video to promote your business or event.',
        includes: ['Up to 3 minutes', 'Storyboard assistance', 'Licensed music', 'Colour grading', '2 revisions'],
        excludes: ['Filming / shoot services'],
      },
      {
        name: 'Business Advertisement',
        price: '₹1,499',
        blurb: 'Ad-ready creative for social campaigns.',
        includes: ['Ad-script assistance', 'Multiple aspect ratios', 'Call-to-action graphics', '2 revisions'],
        excludes: ['Ad spend / media buying'],
      },
    ],
  },
  {
    id: 'ai-video',
    title: 'AI Video Generation',
    note: 'Per-project pricing',
    tiers: [
      {
        name: '15-Second AI Video',
        price: '₹499',
        blurb: 'Perfect for reels, shorts and quick promos.',
        includes: ['AI-generated visuals', 'Up to 15 seconds', 'Captions & music', '1 revision'],
        excludes: ['Complex custom scenes'],
      },
      {
        name: '30-Second AI Promotional Video',
        price: '₹999',
        blurb: 'A complete AI-made promo for your brand.',
        includes: ['AI-generated visuals', 'Up to 30 seconds', 'Voice-over or text overlay', 'Music & transitions', '2 revisions'],
        excludes: ['Actor / location filming'],
      },
      {
        name: 'AI Product Advertisement',
        price: '₹1,499',
        blurb: 'Studio-style product ads generated with AI.',
        includes: ['AI product visuals', 'Up to 30 seconds', 'Ad-formatted for platforms', '2 revisions'],
        excludes: ['Ad spend / media buying'],
      },
      {
        name: 'AI Brand Video',
        price: '₹2,499',
        blurb: 'A cinematic AI brand film that sets you apart.',
        includes: ['Cinematic AI visuals', 'Up to 60 seconds', 'Script & voice-over', 'Sound design', '3 revisions'],
        excludes: ['Actor / location filming'],
        featured: true,
      },
    ],
  },
  {
    id: 'seo',
    title: 'SEO & Marketing',
    note: 'Monthly & one-time options',
    tiers: [
      {
        name: 'Basic SEO',
        price: '₹1,499',
        blurb: 'One-time setup so Google can find you.',
        includes: ['Keyword research', 'On-page optimisation', 'Meta tags & descriptions', 'Google Search Console setup'],
        excludes: ['Ongoing monthly optimisation'],
      },
      {
        name: 'Google Business Profile Optimisation',
        price: '₹799',
        blurb: 'Stand out in local searches and on Maps.',
        includes: ['Full profile setup or audit', 'Category & service keywords', 'Photo & post optimisation', 'Review strategy guide'],
        excludes: ['Ongoing monthly management'],
      },
      {
        name: 'Local SEO',
        price: '₹2,499',
        period: '/month',
        blurb: 'Ongoing work to dominate your local area.',
        includes: ['Monthly keyword tracking', 'Local listings & citations', 'GBP posts & updates', 'Review monitoring', 'Monthly report'],
        excludes: ['Paid ads budget'],
        featured: true,
      },
      {
        name: 'Advertising Management',
        price: '₹1,499',
        period: '/month',
        blurb: 'We set up and manage your ad campaigns.',
        includes: ['Campaign setup (Meta / Google)', 'Audience targeting', 'Ad creative coordination', 'Performance monitoring'],
        excludes: ['Paid ads budget (paid to platforms directly)'],
      },
    ],
  },
];

export type Package = {
  id: string;
  name: string;
  price: string;
  period?: string;
  blurb: string;
  features: string[];
  note?: string;
  cta: string;
};

export const packages: Package[] = [
  {
    id: 'starter-business',
    name: 'Starter Business Package',
    price: '₹3,999',
    blurb: 'Everything a new business needs to get online fast.',
    features: [
      'One-page website',
      'WhatsApp integration',
      'Basic SEO',
      'Google Maps integration',
      'Contact form',
    ],
    cta: 'Start Online',
  },
  {
    id: 'social-growth',
    name: 'Social Growth Package',
    price: '₹2,999',
    period: '/month',
    blurb: 'A full month of professional social media content.',
    features: [
      '12 social media posts',
      '4 reels',
      'Content calendar',
      'Profile optimisation',
      'Performance summary',
    ],
    cta: 'Grow Socially',
  },
  {
    id: 'complete-presence',
    name: 'Complete Digital Presence',
    price: '₹6,999',
    period: '/month',
    blurb: 'Website, social media and SEO — fully handled, every month.',
    features: [
      'Website support',
      '12 social media posts',
      '4 reels',
      'Basic SEO maintenance',
      'Google Business Profile updates',
      'Monthly report',
    ],
    note: 'Initial website development (if you do not yet have a website) is charged separately as a one-time fee.',
    cta: 'Go Complete',
  },
];

export type PortfolioItem = {
  id: string;
  title: string;
  category: string;
  image: string;
  description: string;
  tags: string[];
};

export const portfolioCategories = [
  'All',
  'Website Designs',
  'Social Media Creatives',
  'Video Editing',
  'AI-Generated Videos',
  'Branding & Graphic Design',
];

export const portfolioItems: PortfolioItem[] = [
  {
    id: 'gym',
    title: 'IronPulse Gym — Website',
    category: 'Website Designs',
    image:
      'https://images.pexels.com/photos/13104546/pexels-photo-13104546.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    description:
      'A bold membership-focused gym site with class schedules, trainer profiles and WhatsApp enquiry built in.',
    tags: ['Business Website', 'Membership Landing'],
  },
  {
    id: 'restaurant',
    title: 'Saffron Table — Website',
    category: 'Website Designs',
    image:
      'https://images.pexels.com/photos/31071253/pexels-photo-31071253.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    description:
      'An elegant restaurant concept with digital menu, table reservation form and Google Maps integration.',
    tags: ['Restaurant Website', 'Digital Menu'],
  },
  {
    id: 'salon',
    title: 'Luxe Salon — Website',
    category: 'Website Designs',
    image:
      'https://images.pexels.com/photos/3993308/pexels-photo-3993308.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    description:
      'A refined salon concept with service price lists, booking form and Instagram feed showcase.',
    tags: ['Salon Website', 'Booking Form'],
  },
  {
    id: 'ecommerce',
    title: 'UrbanCart — Online Store',
    category: 'Website Designs',
    image:
      'https://images.pexels.com/photos/6214155/pexels-photo-6214155.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    description:
      'A modern e-commerce concept with product catalogue, cart, checkout and WhatsApp order notifications.',
    tags: ['E-commerce', 'Storefront'],
  },
  {
    id: 'ai-ad',
    title: 'GlowSkin — AI Product Ad',
    category: 'AI-Generated Videos',
    image:
      'https://images.pexels.com/photos/29175402/pexels-photo-29175402.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    description:
      'A cinematic 30-second AI-generated product advertisement with studio lighting and voice-over script.',
    tags: ['AI Video', 'Product Ad'],
  },
  {
    id: 'social-creatives',
    title: 'Café Bloom — Social Creatives',
    category: 'Social Media Creatives',
    image:
      'https://images.pexels.com/photos/360438/pexels-photo-360438.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    description:
      'A month-long Instagram creative set — post designs, stories and reels covers for a local café.',
    tags: ['Instagram', 'Post Design'],
  },
  {
    id: 'reel-edit',
    title: 'FitZone — Reel Edit Series',
    category: 'Video Editing',
    image:
      'https://images.pexels.com/photos/11553189/pexels-photo-11553189.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    description:
      'A high-energy reel edit series with kinetic typography, beat-synced cuts and caption styling.',
    tags: ['Reels', 'Motion Design'],
  },
  {
    id: 'branding',
    title: 'Verde Organics — Brand Identity',
    category: 'Branding & Graphic Design',
    image:
      'https://images.pexels.com/photos/9594090/pexels-photo-9594090.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    description:
      'A complete brand identity concept — logo, colour system, packaging labels and social templates.',
    tags: ['Logo', 'Brand Identity'],
  },
];

export const processSteps = [
  {
    step: '01',
    title: 'Discover',
    description:
      "We start by understanding your business — what you offer, who your customers are and what you want to achieve online.",
    icon: 'Search',
  },
  {
    step: '02',
    title: 'Plan',
    description:
      'We develop a suitable digital strategy and pick the right mix of website, content and marketing for your budget.',
    icon: 'Map',
  },
  {
    step: '03',
    title: 'Create',
    description:
      'We design and build everything — pages, posts, videos and campaigns — keeping you in the loop at every stage.',
    icon: 'Paintbrush',
  },
  {
    step: '04',
    title: 'Grow',
    description:
      'We deliver your project, launch it to the world and provide ongoing support and improvements if you need them.',
    icon: 'Rocket',
  },
];

export const whyUs = [
  {
    title: 'Affordable Pricing',
    description: 'Professional-quality work at prices small businesses can actually afford.',
    icon: 'Wallet',
  },
  {
    title: 'Personalised Service',
    description: 'You work directly with us — your goals shape every design decision.',
    icon: 'UserCheck',
  },
  {
    title: 'Modern AI-Powered Tools',
    description: 'We use the latest AI tools to deliver faster turnarounds and bigger creative value.',
    icon: 'Sparkles',
  },
  {
    title: 'Creative Solutions',
    description: 'No cookie-cutter templates — every project is designed around your brand.',
    icon: 'Lightbulb',
  },
  {
    title: 'Direct Communication',
    description: 'WhatsApp, call or email — quick, clear answers with no agency runaround.',
    icon: 'MessagesSquare',
  },
  {
    title: 'Flexible Packages',
    description: 'Start small and scale up — one-time projects or monthly plans that fit your budget.',
    icon: 'Layers',
  },
  {
    title: 'Small & Local Business Focus',
    description: 'Shops, gyms, restaurants, salons and startups — we specialise in helping local businesses grow online.',
    icon: 'Store',
  },
];

export const about = {
  mission:
    'To make professional digital growth accessible and affordable for every small business, shop and startup — giving them the same quality of online presence that big brands enjoy.',
  vision:
    'A world where every local business, whatever its size or budget, has a strong, beautiful and effective presence online.',
  approach:
    'We combine creativity, technology and affordable digital solutions. Every project starts with your business goals, uses modern AI-assisted tools to move fast, and ends with results you can actually see — enquiries, followers and customers.',
  why:
    'We are an independent digital services venture: no layers of account managers, no inflated retainers, no jargon. You get direct communication, honest pricing and work we are genuinely proud to put our name on.',
};

export const budgetRanges = [
  'Under ₹2,500',
  '₹2,500 – ₹5,000',
  '₹5,000 – ₹10,000',
  '₹10,000 – ₹25,000',
  '₹25,000+',
  'Not sure yet',
];

export const serviceOptions = [
  'Website Development',
  'Social Media Management',
  'Video Editing',
  'AI Video Generation',
  'SEO',
  'Digital Marketing',
  'Branding',
  'Other Services',
];

export const pricingDisclaimer =
  'Paid advertisements, domain, hosting and third-party software costs are additional where applicable.';

export const customQuoteLine =
  'Need something different? Every business is unique — tell us what you need and we will send you a custom quotation within 24 hours.';
