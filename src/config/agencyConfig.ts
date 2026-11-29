/**
 * SAAD ADWORKS — Central Editable Agency Configuration
 *
 * Edit this file to:
 * 1. Set your official business email, WhatsApp number, and Facebook page URL.
 * 2. Activate, modify, or disable specific advertising service categories or items (`enabled: true | false`).
 * 3. Replace sample portfolio `videoUrl` values with your own MP4 files (e.g. "/videos/watch-ad.mp4")
 *    or hosted video URLs as client work is published.
 */

export const AGENCY_BRAND = {
  name: 'SAAD ADWORKS',
  tagline: 'CREATE. INSPIRE. GROW.',
  secondarySlogan: 'Your Vision. Our Creativity.',
  positioning: 'AI-Powered Creative Advertising Agency',
  logoUrl: '/assets/aistudio/1795179462470_6c071f3f.jpg',
} as const;

export const AGENCY_CONTACT_CONFIG = {
  /**
   * Enter your public business inquiry email here (e.g. "hello@yourdomain.com").
   * Leave empty until finalized so no placeholder address is presented as real.
   */
  businessEmail: 'aiadsagency05@gmail.com',

  /**
   * Enter your WhatsApp business number in international format WITHOUT "+" or spaces
   * (e.g. "971501234567" or "447700900123"). Leave empty until configured.
   */
  whatsappNumber: '923462172710',
  whatsappDisplay: '+92 346 2172710',
  whatsappDefaultMessage:
    'Hello SAAD ADWORKS, I would like to discuss a creative advertising project.',
} as const;

export interface SocialChannel {
  id: 'instagram' | 'tiktok' | 'facebook';
  name: string;
  handle: string;
  url: string;
  configured: boolean;
  configNote?: string;
}

export const SOCIAL_CHANNELS: SocialChannel[] = [
  {
    id: 'instagram',
    name: 'Instagram',
    handle: '@saadadcentre',
    url: 'https://www.instagram.com/saadadcentre/',
    configured: true,
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    handle: '@saadadcentre',
    url: 'https://www.tiktok.com/@saadadcentre',
    configured: true,
  },
  {
    id: 'facebook',
    name: 'Facebook',
    handle: 'SAAD ADWORKS',
    // Add your exact verified Facebook Page URL below and set `configured: true`
    url: 'https://www.facebook.com/profile.php?id=61597181904769',
    configured: true,
    configNote: 'Add your verified Facebook Page URL in src/config/agencyConfig.ts',
  },
];

export interface ServiceItem {
  id: string;
  title: string;
  summary: string;
  deliverables: string[];
  enabled: boolean;
}

export interface ServiceCategory {
  id: string;
  code: string;
  title: string;
  shortTitle: string;
  description: string;
  image?: string;
  imageAlt?: string;
  enabled: boolean;
  items: ServiceItem[];
}

export const HERO_VISUAL = {
  image: '/src/assets/images/hero_cinematic_studio_1795934441833.jpg',
  alt: 'Cinema camera on motion-control rig in a dark commercial studio lit with electric blue accents',
};

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'product-advertising',
    code: '01',
    title: 'Product Advertising',
    shortTitle: 'Product Ads',
    description:
      'High-detail product commercials engineered to highlight industrial craft, material textures, and clear value propositions.',
    image: '/src/assets/images/portfolio_luxury_watch_1795934442886.jpg',
    imageAlt: 'Macro commercial photography of a brushed-titanium chronograph watch on dark slate',
    enabled: true,
    items: [
      {
        id: 'luxury-product-commercials',
        title: 'Luxury Product Commercials',
        summary: 'Macro lighting, refined pacing, and atmospheric direction built for premium goods.',
        deliverables: ['Hero Product Film', 'Social Cutdowns', 'High-Res Key Stills'],
        enabled: true,
      },
      {
        id: 'electronics-gadgets-ads',
        title: 'Electronics and Gadgets Advertisements',
        summary: 'Precision visual reveals highlighting hardware details, interfaces, and everyday utility.',
        deliverables: ['Launch Commercial', 'Feature Breakdown', 'Product Stills'],
        enabled: true,
      },
      {
        id: 'watches-accessories-commercials',
        title: 'Watches and Accessories Commercials',
        summary: 'Close-up specular studio compositions capturing metallic finishes, glass, and movement.',
        deliverables: ['15s–30s Spot', 'Vertical Reels', 'Studio Macro Frames'],
        enabled: true,
      },
      {
        id: 'fashion-clothing-ads',
        title: 'Fashion and Clothing Advertisements',
        summary: 'Editorial lookbook motion and campaign spots tailored for seasonal collections.',
        deliverables: ['Collection Film', 'Lookbook Stills', 'Vertical Story Ads'],
        enabled: true,
      },
      {
        id: 'cosmetics-skincare-commercials',
        title: 'Cosmetics and Skincare Commercials',
        summary: 'Clean texture-driven beauty visuals showcasing packaging, finish, and ritual.',
        deliverables: ['Product Reveal', 'Texture Cutdowns', 'Campaign Posters'],
        enabled: true,
      },
      {
        id: 'food-beverage-ads',
        title: 'Food and Beverage Advertisements',
        summary: 'Appetizing studio framing, dynamic pours, and crisp visual storytelling for F&B brands.',
        deliverables: ['Menu Spotlight', 'Short Social Ads', 'Promotional Graphics'],
        enabled: true,
      },
      {
        id: 'lifestyle-product-promotions',
        title: 'Lifestyle Product Promotions',
        summary: 'Relatable everyday scenarios demonstrating how your product fits modern routines.',
        deliverables: ['Lifestyle Ad Film', 'Platform Cutdowns', 'Campaign Visuals'],
        enabled: true,
      },
      {
        id: 'home-furniture-advertising',
        title: 'Home and Furniture Advertising',
        summary: 'Architectural interior compositions showcasing spatial scale, materials, and craft.',
        deliverables: ['Room Showcase', 'Detail Visuals', 'Catalog Artwork'],
        enabled: true,
      },
      {
        id: 'beauty-personal-care',
        title: 'Beauty and Personal Care Commercials',
        summary: 'Polished commercial creative built around clarity, elegance, and product trust.',
        deliverables: ['Commercial Spot', 'Vertical Ads', 'Key Visuals'],
        enabled: true,
      },
      {
        id: 'automotive-product-ads',
        title: 'Automotive Product Advertisements',
        summary: 'Dynamic studio reflections and sleek framing for vehicles, parts, and mobility brands.',
        deliverables: ['Hero Commercial', 'Detail Teasers', 'Digital Posters'],
        enabled: true,
      },
    ],
  },
  {
    id: 'brand-advertising',
    code: '02',
    title: 'Brand Advertising',
    shortTitle: 'Brand Campaigns',
    description:
      'Cohesive brand films and launch campaigns designed to establish identity, build recognition, and communicate vision.',
    image: '/src/assets/images/portfolio_agency_reel_1795934444220.jpg',
    imageAlt: 'Virtual production cinema stage with anamorphic lenses and electric blue lighting',
    enabled: true,
    items: [
      {
        id: 'brand-awareness-campaigns',
        title: 'Brand Awareness Campaigns',
        summary: 'Consistent multi-format visual campaigns that introduce your brand voice across channels.',
        deliverables: ['Campaign Concept', 'Video Suite', 'Ad Artwork'],
        enabled: true,
      },
      {
        id: 'brand-introduction-videos',
        title: 'Brand Introduction Videos',
        summary: 'Clear flagship films explaining who you are, what you build, and why it matters.',
        deliverables: ['60s Brand Film', 'Website Hero Cut', 'Social Teasers'],
        enabled: true,
      },
      {
        id: 'brand-launch-campaigns',
        title: 'Brand Launch Campaigns',
        summary: 'Teaser-to-launch creative sequences crafted for new companies and flagship releases.',
        deliverables: ['Teaser Reel', 'Launch Film', 'Launch Posters'],
        enabled: true,
      },
      {
        id: 'brand-promotional-films',
        title: 'Brand Promotional Films',
        summary: 'Cinematic storytelling connecting your brand values directly with your audience.',
        deliverables: ['Promotional Film', 'Cutdown Pack', 'Thumbnail Suite'],
        enabled: true,
      },
      {
        id: 'corporate-brand-commercials',
        title: 'Corporate Brand Commercials',
        summary: 'Authoritative, modern commercial messaging suited for enterprise and B2B audiences.',
        deliverables: ['Corporate Spot', 'Presentation Cut', 'Digital Assets'],
        enabled: true,
      },
      {
        id: 'business-promotional-videos',
        title: 'Business Promotional Videos',
        summary: 'Focused promotional assets tailored for local, regional, and online service businesses.',
        deliverables: ['Promo Commercial', 'Social Vertical', 'Ad Copy Alignment'],
        enabled: true,
      },
      {
        id: 'brand-identity-promotional',
        title: 'Brand Identity Promotional Content',
        summary: 'Motion graphics and visual vignettes expressing typography, palette, and tone.',
        deliverables: ['Identity Motion', 'Social Kit', 'Campaign Frames'],
        enabled: true,
      },
      {
        id: 'seasonal-special-campaigns',
        title: 'Seasonal and Special Campaigns',
        summary: 'Timely promotional concepts built around retail peaks, holidays, and major events.',
        deliverables: ['Seasonal Video', 'Promotional Posters', 'Story Formats'],
        enabled: true,
      },
    ],
  },
  {
    id: 'commercial-video-production',
    code: '03',
    title: 'Commercial Video Production',
    shortTitle: 'Commercial Video',
    description:
      'Concept-to-delivery video commercials structured for visual clarity, emotional pacing, and multi-screen playback.',
    image: '/src/assets/images/hero_cinematic_studio_1795934441833.jpg',
    imageAlt: 'Motion control cinema rig filming a commercial product sequence',
    enabled: true,
    items: [
      {
        id: 'cinematic-commercials',
        title: 'Cinematic Commercials',
        summary: 'Widescreen framing, sound-ready pacing, and theatrical color grading.',
        deliverables: ['16:9 Master', 'Color-Graded Cut', 'Social Adaptations'],
        enabled: true,
      },
      {
        id: 'tv-style-commercials',
        title: 'TV-Style Commercials',
        summary: 'Structured 15s and 30s broadcast-style narrative spots with crisp calls to action.',
        deliverables: ['30s Master Spot', '15s Cutdown', 'End-Card Variants'],
        enabled: true,
      },
      {
        id: 'storytelling-advertisements',
        title: 'Storytelling Advertisements',
        summary: 'Narrative-led commercials that turn product features into memorable moments.',
        deliverables: ['Script & Storyboard', 'Narrative Film', 'Social Clips'],
        enabled: true,
      },
      {
        id: 'promotional-films',
        title: 'Promotional Films',
        summary: 'Versatile campaign films designed for landing pages, events, and paid placements.',
        deliverables: ['Web Hero Film', 'Paid Ad Cuts', 'Key Frames'],
        enabled: true,
      },
      {
        id: 'corporate-videos',
        title: 'Corporate Videos',
        summary: 'Clean, credible overview films for company profiles, partners, and stakeholders.',
        deliverables: ['Company Overview', 'Executive Cut', 'Presentation Deck Clips'],
        enabled: true,
      },
      {
        id: 'explainer-videos',
        title: 'Explainer Videos',
        summary: 'Structured visual walkthroughs making complex products and services easy to grasp.',
        deliverables: ['Visual Script', 'Explainer Video', 'Short Highlights'],
        enabled: true,
      },
      {
        id: 'short-promotional-commercials',
        title: 'Short Promotional Commercials',
        summary: 'High-retention 10–20 second spots engineered for fast attention capture.',
        deliverables: ['Hook Variants', 'Short Spot', 'Aspect Ratio Pack'],
        enabled: true,
      },
      {
        id: 'product-demonstration-videos',
        title: 'Product Demonstration Videos',
        summary: 'Focused visual demonstrations showing features, ergonomics, and real-world use.',
        deliverables: ['Demo Sequence', 'Feature Callouts', 'E-Commerce Cut'],
        enabled: true,
      },
      {
        id: 'creative-campaign-videos',
        title: 'Creative Campaign Videos',
        summary: 'Concept-driven video series designed around a single unmistakable visual hook.',
        deliverables: ['Hero Concept Film', 'Series Cutdowns', 'Campaign Stills'],
        enabled: true,
      },
    ],
  },
  {
    id: 'ai-powered-advertising',
    code: '04',
    title: 'AI-Powered Advertising',
    shortTitle: 'AI Advertising',
    description:
      'Modern AI-assisted production workflows enabling imaginative environments, rapid concept iteration, and striking visual storytelling.',
    image: '/src/assets/images/portfolio_ai_product_1795934443604.jpg',
    imageAlt: 'Studio commercial render of matte-black and silver wireless headphones over dark reflective glass',
    enabled: true,
    items: [
      {
        id: 'ai-presenter-ads',
        title: 'AI Presenter Advertisements',
        summary: 'Clear, studio-styled presenter-led spots tailored to your script and brand tone.',
        deliverables: ['Scripted Ad', 'Multi-Language Option', 'Vertical & Wide Cuts'],
        enabled: true,
      },
      {
        id: 'ai-product-commercials',
        title: 'AI Product Commercials',
        summary: 'Elevated product scenes combining your real product identity with bespoke studio sets.',
        deliverables: ['Concept Commercial', 'Scene Variations', 'Ad Creatives'],
        enabled: true,
      },
      {
        id: 'ai-brand-campaigns',
        title: 'AI Brand Campaigns',
        summary: 'Scalable visual systems allowing brands to test creative angles without studio bottlenecks.',
        deliverables: ['Campaign Suite', 'Visual Variations', 'Social Formats'],
        enabled: true,
      },
      {
        id: 'ai-character-ads',
        title: 'AI Character Advertisements',
        summary: 'Stylized character-led brand narratives built for memorable recall and engagement.',
        deliverables: ['Character Concept', 'Commercial Spot', 'Social Clips'],
        enabled: true,
      },
      {
        id: 'ai-visual-storytelling',
        title: 'AI Visual Storytelling',
        summary: 'Imaginative worlds, transitions, and surreal visual metaphors directed for brand impact.',
        deliverables: ['Concept Film', 'Storyboard Frames', 'Social Teasers'],
        enabled: true,
      },
      {
        id: 'ai-powered-promotional-videos',
        title: 'AI-Powered Promotional Videos',
        summary: 'Agile promotional video production crafted to take ideas from brief to screen cleanly.',
        deliverables: ['Promo Video', 'Hook Alternatives', 'Platform Sizing'],
        enabled: true,
      },
      {
        id: 'ai-generated-creative-scenes',
        title: 'AI-Generated Creative Scenes',
        summary: 'Architectural, natural, or studio environments crafted specifically around your product.',
        deliverables: ['Bespoke Environments', 'Motion Loops', 'Campaign Stills'],
        enabled: true,
      },
      {
        id: 'ai-assisted-commercial-production',
        title: 'AI-Assisted Commercial Production',
        summary: 'Hybrid creative direction blending human art direction with modern AI generation tools.',
        deliverables: ['Creative Direction', 'Hybrid Commercial', 'Master Deliverables'],
        enabled: true,
      },
    ],
  },
  {
    id: 'digital-social-advertising',
    code: '05',
    title: 'Digital and Social Media Advertising',
    shortTitle: 'Social & Digital',
    description:
      'Platform-native commercial assets built with thumb-stopping opening frames and clean vertical, square, and widescreen framing.',
    image: '/src/assets/images/service_cosmetics_beauty_1795934443369.jpg',
    imageAlt: 'Luxury frosted glass skincare serum bottle on dark basalt stone with electric blue rim lighting',
    enabled: true,
    items: [
      {
        id: 'instagram-ads',
        title: 'Instagram Advertisements',
        summary: 'Feed, Reels, and Stories creatives styled to stop scrolling without sacrificing brand polish.',
        deliverables: ['9:16 Reels Ad', '4:5 Feed Ad', 'Story Sequence'],
        enabled: true,
      },
      {
        id: 'facebook-ads',
        title: 'Facebook Advertisements',
        summary: 'Clear value-first video and static creatives optimized for feed attention and conversion.',
        deliverables: ['1:1 / 4:5 Video', 'Static Variants', 'Headline Hook Frames'],
        enabled: true,
      },
      {
        id: 'tiktok-ads',
        title: 'TikTok Advertisements',
        summary: 'Fast-paced native vertical spots with crisp visual hooks in the first two seconds.',
        deliverables: ['9:16 Vertical Spot', 'Hook Variations', 'Caption-Safe Framing'],
        enabled: true,
      },
      {
        id: 'youtube-commercials',
        title: 'YouTube Commercials',
        summary: 'Skippable and non-skippable widescreen commercial spots structured for immediate clarity.',
        deliverables: ['16:9 Commercial', '6s Bumper Option', 'End-Screen Layout'],
        enabled: true,
      },
      {
        id: 'promotional-reels',
        title: 'Promotional Reels',
        summary: 'Dynamic short-form showcase reels highlighting products, launches, and brand atmosphere.',
        deliverables: ['Vertical Reel', 'Beat-Synced Edit', 'Cover Frame'],
        enabled: true,
      },
      {
        id: 'youtube-shorts-ads',
        title: 'YouTube Shorts Advertisements',
        summary: 'Punchy vertical video ads engineered for mobile-first short-form discovery.',
        deliverables: ['9:16 Short Ad', 'Opening Hook Cut', 'Call-to-Action Frame'],
        enabled: true,
      },
      {
        id: 'social-media-campaign-creatives',
        title: 'Social Media Campaign Creatives',
        summary: 'Coordinated multi-post video and graphic packs keeping every channel visually unified.',
        deliverables: ['Multi-Format Pack', 'Campaign Posters', 'Motion Clips'],
        enabled: true,
      },
      {
        id: 'vertical-video-commercials',
        title: 'Vertical Video Commercials',
        summary: 'True 9:16 compositions framed for mobile screens from concept stage—never awkward crops.',
        deliverables: ['Native 9:16 Master', 'Safe-Zone Checked', 'Social Stills'],
        enabled: true,
      },
      {
        id: 'digital-promotional-content',
        title: 'Digital Promotional Content',
        summary: 'Always-on promotional clips and banner visuals built for websites and ad managers.',
        deliverables: ['Web Video Loop', 'Display Visuals', 'Social Cutdowns'],
        enabled: true,
      },
    ],
  },
  {
    id: 'industry-specific-advertising',
    code: '06',
    title: 'Industry-Specific Advertising',
    shortTitle: 'Industry Solutions',
    description:
      'Tailored creative direction adapted to the visual standards, buyer expectations, and formats of specific business sectors.',
    image: '/src/assets/images/industry_automotive_concept_1795934444373.jpg',
    imageAlt: 'Sleek metallic sports coupe inside an obsidian concrete studio with electric blue overhead reflection',
    enabled: true,
    items: [
      {
        id: 'sector-real-estate',
        title: 'Real Estate and Property',
        summary: 'Architectural showcase films, luxury residence teasers, and developer campaign visuals.',
        deliverables: ['Property Showcase', 'Vertical Reels', 'Launch Posters'],
        enabled: true,
      },
      {
        id: 'sector-automotive',
        title: 'Automotive and Transportation',
        summary: 'High-contrast studio vehicle commercials, dealership spotlights, and mobility launches.',
        deliverables: ['Vehicle Film', 'Detail Teasers', 'Social Ads'],
        enabled: true,
      },
      {
        id: 'sector-restaurants-food',
        title: 'Restaurants and Food Businesses',
        summary: 'Flavor-forward culinary reels, venue atmosphere promos, and seasonal menu campaigns.',
        deliverables: ['Menu Promo Reel', 'Venue Teaser', 'Poster Artwork'],
        enabled: true,
      },
      {
        id: 'sector-hotels-hospitality',
        title: 'Hotels and Hospitality',
        summary: 'Atmospheric destination and suite films designed to communicate guest experience.',
        deliverables: ['Property Film', 'Experience Cutdowns', 'Campaign Stills'],
        enabled: true,
      },
      {
        id: 'sector-travel-tourism',
        title: 'Travel and Tourism',
        summary: 'Evocative destination storytelling and package campaign creatives for travelers.',
        deliverables: ['Destination Spot', 'Itinerary Reels', 'Promotional Graphics'],
        enabled: true,
      },
      {
        id: 'sector-technology-software',
        title: 'Technology and Software',
        summary: 'Clean, modern product reveals and concept commercials for SaaS, apps, and hardware.',
        deliverables: ['Product Launch Film', 'Explainer Cut', 'Social Ad Kit'],
        enabled: true,
      },
      {
        id: 'sector-education-training',
        title: 'Education and Training',
        summary: 'Trustworthy enrollment campaigns and clear program overview videos for institutions.',
        deliverables: ['Enrollment Spot', 'Program Explainer', 'Social Visuals'],
        enabled: true,
      },
      {
        id: 'sector-retail-ecommerce',
        title: 'Retail and E-commerce',
        summary: 'Conversion-focused product showcases and seasonal promotional creatives for online stores.',
        deliverables: ['Product Ad Pack', 'Collection Reel', 'Offer Graphics'],
        enabled: true,
      },
      {
        id: 'sector-fashion-lifestyle',
        title: 'Fashion and Lifestyle',
        summary: 'Editorial visual campaigns blending aesthetic confidence with clean product focus.',
        deliverables: ['Editorial Film', 'Lookbook Cutdowns', 'Campaign Posters'],
        enabled: true,
      },
      {
        id: 'sector-health-beauty',
        title: 'Health and Beauty Businesses',
        summary: 'Refined clinic, wellness, and skincare commercials prioritizing visual elegance and trust.',
        deliverables: ['Brand Commercial', 'Service Spotlight', 'Social Creatives'],
        enabled: true,
      },
      {
        id: 'sector-corporate-services',
        title: 'Corporate and Professional Services',
        summary: 'Credible visual positioning films and digital campaigns for firms and consultancies.',
        deliverables: ['Corporate Overview', 'LinkedIn & Web Cuts', 'Brand Artwork'],
        enabled: true,
      },
    ],
  },
  {
    id: 'creative-visual-services',
    code: '07',
    title: 'Creative Visual Services',
    shortTitle: 'Creative Visuals',
    description:
      'Still campaign artwork, AI product photography concepts, and advertising graphics crafted to pair seamlessly with video campaigns.',
    enabled: true,
    items: [
      {
        id: 'product-photography-concepts',
        title: 'Product Photography Concepts',
        summary: 'Art-directed studio lighting and composition concepts ready for commercial rollout.',
        deliverables: ['Key Visual Series', 'Color-Graded Stills', 'Print & Web Crops'],
        enabled: true,
      },
      {
        id: 'ai-product-visuals',
        title: 'AI Product Visuals',
        summary: 'Studio-grade product scenes placing your item into dramatic, cohesive visual environments.',
        deliverables: ['Hero Stills', 'E-Commerce Banners', 'Aspect Variants'],
        enabled: true,
      },
      {
        id: 'advertising-posters',
        title: 'Advertising Posters',
        summary: 'High-impact campaign posters combining bold typography with clean product framing.',
        deliverables: ['Vertical Posters', 'Landscape Banners', 'Print-Ready Exports'],
        enabled: true,
      },
      {
        id: 'promotional-graphics',
        title: 'Promotional Graphics',
        summary: 'Clean, legible launch announcements, offer cards, and product feature graphics.',
        deliverables: ['Launch Graphics', 'Social Carousels', 'Web Banners'],
        enabled: true,
      },
      {
        id: 'campaign-visuals',
        title: 'Campaign Visuals',
        summary: 'Unified visual key art establishing the aesthetic direction of an entire campaign.',
        deliverables: ['Master Key Visual', 'Channel Adaptations', 'Style Guide Frame'],
        enabled: true,
      },
      {
        id: 'social-media-creative-designs',
        title: 'Social Media Creative Designs',
        summary: 'Editorial feed layouts, story frames, and cohesive brand templates for social channels.',
        deliverables: ['Feed Post Suite', 'Story Templates', 'Carousel Graphics'],
        enabled: true,
      },
      {
        id: 'brand-promotional-artwork',
        title: 'Brand Promotional Artwork',
        summary: 'Distinctive commercial visuals reinforcing brand recognition across digital touchpoints.',
        deliverables: ['Hero Artwork', 'Digital Display Kit', 'Campaign Assets'],
        enabled: true,
      },
    ],
  },
];

export interface IndustryCard {
  id: string;
  name: string;
  summary: string;
  focusFormats: string;
  image?: string;
  imageAlt?: string;
}

export const INDUSTRIES_LIST: IndustryCard[] = [
  {
    id: 'fashion-lifestyle',
    name: 'Fashion and Lifestyle',
    summary:
      'Editorial motion lookbooks, seasonal drop teasers, and refined vertical video ads built around silhouette and texture.',
    focusFormats: '9:16 Reels · Lookbook Films · Campaign Posters',
    image: '/src/assets/images/service_cosmetics_beauty_1795934443369.jpg',
    imageAlt: 'High-fashion studio visual aesthetic',
  },
  {
    id: 'technology-electronics',
    name: 'Technology and Electronics',
    summary:
      'Clean hardware reveals, AI product commercials, and structured feature explainers highlighting precision design.',
    focusFormats: '16:9 Launch Films · Product Demos · YouTube Ads',
    image: '/src/assets/images/portfolio_ai_product_1795934443604.jpg',
    imageAlt: 'Studio render of matte-black and silver wireless headphones',
  },
  {
    id: 'beauty-cosmetics',
    name: 'Beauty and Cosmetics',
    summary:
      'Luminous macro product visuals, skincare ritual commercials, and cohesive launch graphics for modern beauty brands.',
    focusFormats: 'Macro Product Spots · Story Ads · Key Visuals',
    image: '/src/assets/images/service_cosmetics_beauty_1795934443369.jpg',
    imageAlt: 'Luxury frosted serum bottle on basalt stone',
  },
  {
    id: 'food-restaurants',
    name: 'Food and Restaurants',
    summary:
      'Appetite-driven short commercials, signature dish spotlights, and local promotional campaigns for dining brands.',
    focusFormats: 'Short Promo Reels · Menu Visuals · Offer Posters',
  },
  {
    id: 'real-estate',
    name: 'Real Estate',
    summary:
      'Architectural atmosphere films, development launch campaigns, and high-trust digital presentations for properties.',
    focusFormats: 'Property Showcase · Developer Films · Social Cutdowns',
  },
  {
    id: 'automotive',
    name: 'Automotive',
    summary:
      'Studio reflection commercials, performance teasers, and showroom campaign visuals tailored for mobility brands.',
    focusFormats: 'Cinematic Spots · Detail Teasers · Digital Posters',
    image: '/src/assets/images/industry_automotive_concept_1795934444373.jpg',
    imageAlt: 'Metallic sports coupe in dark concrete studio',
  },
  {
    id: 'retail-ecommerce',
    name: 'Retail and E-commerce',
    summary:
      'Scroll-stopping product ads, multi-angle showcase clips, and seasonal campaign creatives built to drive store discovery.',
    focusFormats: 'Product Video Ads · Carousels · Conversion Cuts',
    image: '/src/assets/images/portfolio_luxury_watch_1795934442886.jpg',
    imageAlt: 'Luxury wristwatch product photography',
  },
  {
    id: 'travel-hospitality',
    name: 'Travel and Hospitality',
    summary:
      'Immersive destination storytelling and boutique hotel films capturing mood, architecture, and guest experience.',
    focusFormats: 'Destination Films · Vertical Reels · Web Hero Video',
  },
  {
    id: 'education',
    name: 'Education',
    summary:
      'Clear program introduction videos, campus or course promos, and structured explainer content for learning providers.',
    focusFormats: 'Program Explainers · Enrollment Ads · Social Kits',
  },
  {
    id: 'corporate-businesses',
    name: 'Corporate Businesses',
    summary:
      'Credible brand introduction films, B2B service commercials, and executive presentation visuals with polished restraint.',
    focusFormats: 'Brand Films · Corporate Commercials · Key Artwork',
    image: '/src/assets/images/portfolio_agency_reel_1795934444220.jpg',
    imageAlt: 'Virtual production commercial stage',
  },
];

export const PORTFOLIO_CATEGORIES = [
  'All Work',
  'Product Commercials',
  'Brand Advertisements',
  'AI-Powered Commercials',
  'Cinematic Video Ads',
  'Corporate Promotions',
  'Social Media Advertisements',
  'Creative Visual Campaigns',
] as const;

export type PortfolioCategory = (typeof PORTFOLIO_CATEGORIES)[number];

export interface PortfolioProject {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'All Work'>;
  format: string;
  duration: string;
  isSampleConcept: boolean;
  labelNote: string;
  summary: string;
  creativeApproach: string[];
  posterImage: string;
  posterAlt: string;
  /**
   * Add your hosted MP4 path (e.g. "/videos/watch-commercial.mp4") or external video URL here.
   * When left empty, clicking opens the interactive Storyboard & Director's Treatment preview
   * with clear instructions on attaching your MP4 asset.
   */
  videoUrl: string;
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'premium-watch-commercial',
    title: 'Premium Watch Commercial',
    category: 'Product Commercials',
    format: '16:9 Master · 9:16 Social Cut',
    duration: '00:30',
    isSampleConcept: true,
    labelNote: 'Sample Concept Work',
    summary:
      'A high-contrast macro timepiece commercial pairing wet obsidian textures, brushed titanium surfaces, and precision electric-blue rim lighting.',
    creativeApproach: [
      'Macro focal sweeps across bezel and sapphire crystal reflections',
      'Minimalist metallic-silver and cobalt color grading',
      'Rhythmic pacing structured for both hero web playback and 15s social cutdowns',
    ],
    posterImage: '/src/assets/images/portfolio_luxury_watch_1795934442886.jpg',
    posterAlt: 'Premium brushed-titanium chronograph watch on dark wet obsidian slate',
    videoUrl: '',
  },
  {
    id: 'saad-adworks-agency-intro',
    title: 'SAAD ADWORKS Agency Introduction',
    category: 'Brand Advertisements',
    format: '16:9 Cinema Widescreen',
    duration: '00:45',
    isSampleConcept: true,
    labelNote: 'Agency Showreel Concept',
    summary:
      'An introduction to SAAD ADWORKS — showcasing our blend of creative direction, AI-powered visual production, and cinematic commercial storytelling.',
    creativeApproach: [
      'Architectural virtual-stage framing with anamorphic lens character',
      'Editorial pacing built around the CREATE. INSPIRE. GROW. manifesto',
      'Unified Deep Black, Electric Blue, and Metallic Silver brand visual language',
    ],
    posterImage: '/src/assets/images/portfolio_agency_reel_1795934444220.jpg',
    posterAlt: 'SAAD ADWORKS virtual production stage with cinema camera and electric blue lighting',
    videoUrl: '',
  },
  {
    id: 'ai-product-advertisement',
    title: 'AI Product Advertisement',
    category: 'AI-Powered Commercials',
    format: '16:9 · 9:16 Vertical',
    duration: '00:25',
    isSampleConcept: true,
    labelNote: 'Sample Concept Work',
    summary:
      'An AI-assisted flagship audio hardware commercial placing sleek industrial design inside a sculpted dark-glass studio environment.',
    creativeApproach: [
      'AI-generated studio environment lighting tailored to matte metal contours',
      'Zero physical set overhead with rapid multi-angle visual exploration',
      'Delivered with matching still key visuals for paid social placements',
    ],
    posterImage: '/src/assets/images/portfolio_ai_product_1795934443604.jpg',
    posterAlt: 'Matte-black and brushed silver wireless headphones floating over reflective dark glass',
    videoUrl: '',
  },
  {
    id: 'obsidian-coupe-cinema-spot',
    title: 'Automotive Studio Silhouette Spot',
    category: 'Cinematic Video Ads',
    format: '16:9 Anamorphic',
    duration: '00:35',
    isSampleConcept: true,
    labelNote: 'Sample Concept Work',
    summary:
      'Minimalist concrete cyclorama lighting study highlighting aerodynamic bodywork through a single electric-blue overhead linear reflection.',
    creativeApproach: [
      'Controlled overhead light strip tracing vehicle contours in motion',
      'Atmospheric concrete studio depth with restrained camera movement',
      'Clean end-frame brand lockup tailored for automotive launches',
    ],
    posterImage: '/src/assets/images/industry_automotive_concept_1795934444373.jpg',
    posterAlt: 'Metallic electric sports coupe inside a dark concrete studio',
    videoUrl: '',
  },
  {
    id: 'botanical-serum-social-campaign',
    title: 'Luxury Skincare Social Launch',
    category: 'Social Media Advertisements',
    format: '9:16 Vertical · 4:5 Feed',
    duration: '00:15',
    isSampleConcept: true,
    labelNote: 'Sample Concept Work',
    summary:
      'A crisp 15-second vertical product reveal contrasting dark basalt stone, fine studio mist, and frosted glass packaging.',
    creativeApproach: [
      'Immediate 2-second visual hook engineered for Instagram Reels and TikTok',
      'Tactile surface contrast between raw stone and brushed metal cap',
      'Safe-zone checked layout leaving clean margin for native platform UI',
    ],
    posterImage: '/src/assets/images/service_cosmetics_beauty_1795934443369.jpg',
    posterAlt: 'Frosted dark glass skincare serum bottle on sculpted basalt stone',
    videoUrl: '',
  },
  {
    id: 'motion-rig-corporate-film',
    title: 'Precision Production Brand Film',
    category: 'Corporate Promotions',
    format: '16:9 Master',
    duration: '01:00',
    isSampleConcept: true,
    labelNote: 'Sample Concept Work',
    summary:
      'Corporate brand showcase concept illustrating disciplined engineering, creative process, and visual quality for enterprise partners.',
    creativeApproach: [
      'Precision motion-control camera language conveying technical trust',
      'Balanced narrative pacing with space for executive voiceover',
      'Clean graphic titles paired with uncrowded frame composition',
    ],
    posterImage: '/src/assets/images/hero_cinematic_studio_1795934441833.jpg',
    posterAlt: 'Motion-control cinema camera filming in a dark studio',
    videoUrl: '',
  },
  {
    id: 'monolith-key-visual-suite',
    title: 'Monolith Hardware Key Visuals',
    category: 'Creative Visual Campaigns',
    format: '4:5 · 16:9 Still Series',
    duration: 'Visual Suite',
    isSampleConcept: true,
    labelNote: 'Sample Concept Work',
    summary:
      'Coordinated campaign artwork and advertising poster frames crafted to unify web banners, social feeds, and product launch decks.',
    creativeApproach: [
      'Consistent deep-black and electric-blue lighting across every deliverable',
      'Typography-ready negative space for clear offer and brand messaging',
      'High-resolution exports structured for print and digital placements',
    ],
    posterImage: '/src/assets/images/portfolio_ai_product_1795934443604.jpg',
    posterAlt: 'Studio campaign key visual of minimalist audio hardware',
    videoUrl: '',
  },
];

export interface AdvantageItem {
  number: string;
  title: string;
  description: string;
}

export const WHY_CHOOSE_ITEMS: AdvantageItem[] = [
  {
    number: '01',
    title: 'AI-Powered Creativity',
    description:
      'We combine modern AI visual generation with human creative direction to explore bold commercial scenes quickly and thoughtfully.',
  },
  {
    number: '02',
    title: 'Cinematic Visual Storytelling',
    description:
      'Every frame is composed with deliberate lighting, depth, and rhythm so your brand communicates like a flagship production.',
  },
  {
    number: '03',
    title: 'Product-Focused Presentation',
    description:
      'Your product remains the hero—with attention to materials, silhouette, reflections, and clear visual purpose.',
  },
  {
    number: '04',
    title: 'Modern Advertising Concepts',
    description:
      'Fresh commercial angles built for contemporary audiences rather than recycled, dated advertising templates.',
  },
  {
    number: '05',
    title: 'Attention to Visual Detail',
    description:
      'Consistent typography, clean color grading, and disciplined framing ensure every deliverable feels cohesive and intentional.',
  },
  {
    number: '06',
    title: 'Flexible Creative Solutions',
    description:
      'From focused single-product spots to multi-asset brand campaigns, scopes adapt cleanly to your timeline and goals.',
  },
  {
    number: '07',
    title: 'Social Media Ready Formats',
    description:
      'Deliverables are framed natively for widescreen 16:9, feed 4:5, and vertical 9:16 placements across modern platforms.',
  },
  {
    number: '08',
    title: 'Client-Focused Communication',
    description:
      'Clear project scoping, direct creative collaboration, and transparent milestones from initial inquiry to final export.',
  },
];

export const INQUIRY_PROJECT_TYPES = [
  'Single Commercial Video',
  'Product Launch Campaign',
  'Brand Introduction / Awareness Film',
  'Social Media Ad Pack (Reels / TikTok / Shorts)',
  'AI-Powered Commercial Concept',
  'Product Visuals & Advertising Posters',
  'Multi-Format Ongoing Campaign',
  'Other Custom Requirement',
];

export const INQUIRY_VIDEO_FORMATS = [
  '16:9 Widescreen (YouTube / Website / TV-Style)',
  '9:16 Vertical (Instagram Reels / TikTok / YouTube Shorts)',
  '1:1 Square / 4:5 Feed (Instagram / Facebook)',
  'Multi-Format Bundle (16:9 + 9:16 + 4:5)',
  'Still Campaign Artwork / Posters Only',
  'Open to Creative Recommendation',
];

export const INQUIRY_BUDGET_OPTIONS = [
  'Prefer to discuss after scoping',
  'Under $500',
  '$500 – $1,500',
  '$1,500 – $3,500',
  '$3,500 – $7,500',
  '$7,500+',
];
