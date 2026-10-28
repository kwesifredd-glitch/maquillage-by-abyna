/**
 * Maquillage by Abyna — Brand Content & Configuration Data
 * 
 * Central hub for all site copy, rates, portfolio items, and business details.
 * To update pricing, add new photos, or adjust FAQs, simply edit this file!
 */

const SITE_CONFIG = {
  brand: {
    name: "Maquillage by Abyna",
    tagline: "Luxury Bridal, Editorial & Branding Makeup Artistry",
    shortBio: "Luxury that finds you. Over 10 years of experience enhancing natural beauty, connecting with your essence, and bringing sophistication right to your doorstep.",
    artist: "Abena Egyirwah Arthur",
    location: "Accra, Ghana",
    serviceArea: "Accra (transport inclusive), Tema, Aburi, Kumasi, Takoradi & Worldwide",
    email: "maquillagebyabyna@gmail.com",
    phone: "+233 24 424 6095",
    phoneDisplay: "+233 (0) 24 424 6095 / 020 538 5949",
    whatsappNumber: "233244246095",
    instagramHandle: "@maquillage_by_abyna",
    instagramUrl: "https://instagram.com/maquillage_by_abyna",
    tiktokHandle: "@maquillagebyabyna",
    tiktokUrl: "https://tiktok.com/@maquillagebyabyna",
    formspreeEndpoint: "https://formspree.io/f/xbjnqweo",
    workingHours: "Monday – Sunday: By Appointment (Bridal call-times as scheduled)",
    scripture: "“Therefore, if anyone is in Christ, he is a new creation; old things have passed away; behold, all things have become new.” Amen. — 2 Corinthians 5:17",
    paymentInfo: {
      bank: {
        bankName: "FIRST ATLANTIC BANK",
        accountName: "MAQUILLAGE_BY_ABYNA",
        accountNum: "0738292761010",
        branch: "AIRPORT"
      },
      momo: {
        network: "MTN Mobile Money",
        accountName: "Maquillage_by_Abyna \\ Abena Egyirwah Arthur",
        accountNum: "0244246095"
      },
      depositNotice: "70% non-refundable deposit required to secure your date."
    }
  },

  hero: {
    headline: "Welcome — Let's Make Your Bridal Look Unforgettable",
    subline: "Bespoke, skin-first bridal makeup designed to withstand tropical humidity and glow effortlessly from morning prep to the final dance.",
    primaryCta: "Inquire for Your Date",
    secondaryCta: "Explore Packages",
    heroImage: "assets/images/portfolio/white-wedding/white-02.jpg",
  },

  brandIntro: {
    heading: "Hi, Bridies!",
    subtitle: "OVER 10 YEARS OF ENHANCING NATURAL BEAUTY",
    paragraphs: [
      "Hey, love! I’m Abena Egyirwah Arthur, with over 10 years of experience in enhancing natural beauty. I’m here to bring your makeup vision to life. Whether you’re after a glamorous look, a soft, natural glow, or bold artistry for a special occasion, I’ve got you covered.",
      "We believe in expressing your unique essence, regardless of the occasion. Whether it’s a wedding, engagement, court signing, brand photo shoot, or personal photo shoot, we curate experiences where every brushstroke reflects your narrative.",
      "On-location convenience: We bring the sophistication of luxurious beauty services right to your doorstep. Maquillage by Abyna offers carefully customized looks for brides and celebrants of all kinds."
    ],
    quote: "“Can’t wait to meet you and create some makeup magic together.”",
    quoteAuthor: "Abena Egyirwah Arthur — Founder & Lead Artist"
  },

  rates: [
    {
      id: "blushing-bride",
      title: "The Blushing Bride",
      subtitle: "For brides who love a natural yet amplified look.",
      badge: "One Event",
      featured: false,
      priceGHS: "GHC 5,500",
      features: [
        "Natural and polished, long-lasting bridal makeup for your big day",
        "3-hour session (traditional or wedding event, one event)",
        "Full face makeup with detailed skin prep (waterproof)",
        "High-end skin care prep & luxury foundation",
        "Detailed eyeshadow look with highlights & contour",
        "Mink strip lashes of your choice & flutter lip pie",
        "Free touch-up kits (pencils, glosses, mini beauty blender)",
        "30-minute Zoom consultation",
        "2 professional pictures included",
        "30-second short process video"
      ],
      ctaText: "Book The Blushing Bride"
    },
    {
      id: "mum-and-i",
      title: "My Mum & I Timeless",
      subtitle: "For brides who want to elevate their makeup look with mom included.",
      badge: "Bride + Mom",
      featured: false,
      priceGHS: "GHC 6,700",
      features: [
        "Full face makeup for the bride with detailed skin prep (waterproof)",
        "High-end skincare prep, luxury foundation & detailed eyeshadow",
        "Contour, highlights, custom mink strip lashes & flutter lip pie",
        "Free bridal touch-up kits (pencils, glosses, mini beauty blender)",
        "30-minute Zoom consultation, 2 pro pictures & 30-sec process video",
        "Full makeup & skincare for Bride's Mum with high-end foundation",
        "Simple eye look curated for Mum with contour & highlights",
        "Mink lashes (small type) for Mum"
      ],
      ctaText: "Book My Mum & I"
    },
    {
      id: "modern-glam",
      title: "The Modern Glam Bride",
      subtitle: "For brides looking for a standout, glamorous look with two events on the same day.",
      badge: "Same-Day 2 Events",
      featured: true,
      priceGHS: "GHC 7,800",
      features: [
        "Two events on the same day (Traditional & White Wedding)",
        "7 hours coverage (for events that aren't full-day)",
        "Makeup for bride with detailed waterproof skin prep for first look",
        "High-end skin care prep & luxury foundation",
        "Detailed, glamorous eyeshadow, contour, highlights & mink lashes",
        "Flutter lip-pie & Ombré lips",
        "Free touch-up kit (pencils, glosses, mini beauty blender)",
        "30-minute Zoom consultation, 2 pro pictures & 30-sec process video",
        "Second session included: Overall skin work touch-up, lipstick change, highlights, contour & new mink lashes"
      ],
      ctaText: "Book Modern Glam"
    },
    {
      id: "concierge",
      title: "The Concierge Package",
      subtitle: "Most luxurious bridal service for engagement & wedding on different days.",
      badge: "2 Different Days",
      featured: true,
      priceGHS: "GHC 10,000",
      features: [
        "Engagement & Wedding on different days (2 complete dates)",
        "1-hour Zoom consultation",
        "Full face makeup for bride with detailed skin prep (waterproof)",
        "High-end skin care prep & luxury foundation",
        "Detailed eyeshadow look, highlights, contour & mink lashes",
        "Flutter lippie, ombré, or sultry (choose your choice)",
        "Free touch-up kits (pencils, glosses, mini beauty blender, blotting paper)",
        "4 professional pictures",
        "30-second flawless content process video"
      ],
      ctaText: "Book The Concierge"
    },
    {
      id: "mega-bride",
      title: "Maquillage Mega Bride",
      subtitle: "Let’s get you looking stunning: Engagement, Wedding, Mum & Maid of Honour.",
      badge: "Ultimate Experience",
      featured: false,
      priceGHS: "GHC 15,000",
      features: [
        "Engagement & Wedding on different days",
        "Mum included for both Traditional and Wedding",
        "Maid of Honour included for Wedding",
        "1-hour Zoom consultation & waterproof full face makeup",
        "High-end skin care prep & luxury foundation",
        "Mink lashes, choice of lip (flutter lippie, ombré, sultry)",
        "Free touch-up kits (pencils, glosses, mini beauty blender, blotting paper)",
        "5 professional pictures & 30-second flawless content video",
        "Details for Mum (both events): Makeup, skincare, high-end foundation, simple curated eye look, contour, highlights, small mink lashes",
        "Details for MOH (wedding): Makeup, skincare, high-end foundation, simple eye look, contour, highlights, mink lashes"
      ],
      ctaText: "Book Mega Bride"
    }
  ],

  trials: [
    {
      type: "Studio Session",
      priceGHS: "GHC 1,500",
      description: "Dedicated preview at our studio. Perfect opportunity to explore skin type, preferred techniques, and desired finish (radiant or princess matte). Can also be used for pre-wedding photo shoots."
    },
    {
      type: "Home Service / On-Location",
      priceGHS: "GHC 3,500",
      description: "Full in-person bridal preview and consultation delivered right to your location or doorstep. Perfect for synchronizing with pre-wedding video and photography sessions."
    }
  ],

  aLaCarte: [
    { name: "Sunday Thanksgiving", priceGHS: "GHC 3,500" },
    { name: "Shoots (Brand / Editorial / Personal)", priceGHS: "GHC 3,000" },
    { name: "Baby Christening", priceGHS: "GHC 3,000" },
    { name: "Party Celebrant", priceGHS: "GHC 3,000" },
    { name: "Graduation or Prom", priceGHS: "GHC 3,000" },
    { name: "Home Service", priceGHS: "GHC 2,500" },
    { name: "Studio Services", priceGHS: "GHC 2,000" },
    { name: "Mother of the Bride", priceGHS: "GHC 1,000" },
    { name: "Extra Looks / Touch-Up Change", priceGHS: "GHC 1,000" },
    { name: "Bridesmaids", priceGHS: "GHC 700" }
  ],

  transportation: {
    accra: "All prices are inclusive of transportation within Accra (NO transportation fee for Accra).",
    outskirts: "Tema, Aburi, Amasaman & Kasoa attracts an extra GHC 300.",
    travel: "Events outside of Accra attract extra fees. Flights & hotel must be booked if there is a sleepover before the event. Flights apply for Kumasi, Takoradi & North."
  },

  howToBook: [
    "Confirm availability of your desired date",
    "Choose your preferred package",
    "70% deposit must be made (non-refundable)",
    "Invoice will be sent out",
    "Receipts & contract sent out",
    "Agree on trial date and wedding morning details",
    "Your day is secured, and trust the team to make memories with you"
  ],

  portfolio: [
    // Traditional Wedding
    {
      id: "trad-01",
      title: "Regal Islamic Bridal Grace",
      category: "traditional",
      categoryLabel: "Traditional Wedding",
      image: "assets/images/portfolio/traditional/trad-01.jpg",
      thumbnail: "assets/images/portfolio/thumbs/trad-01.jpg",
      description: "Warm golden tones, sculpted bone structure, and exquisite henna detailing harmonized with gold jewelry and saffron veil.",
      tag: "Northern & Islamic Bridal"
    },
    {
      id: "trad-02",
      title: "Golden Saffron Elegance",
      category: "traditional",
      categoryLabel: "Traditional Wedding",
      image: "assets/images/portfolio/traditional/trad-02.jpg",
      thumbnail: "assets/images/portfolio/thumbs/trad-02.jpg",
      description: "Luminous velvet complexion paired with delicate smokey eyes and high-shine neutral lip.",
      tag: "Islamic Ceremony"
    },
    {
      id: "trad-05",
      title: "Royal Purple Beaded Radiance",
      category: "traditional",
      categoryLabel: "Traditional Wedding",
      image: "assets/images/portfolio/traditional/trad-05.jpg",
      thumbnail: "assets/images/portfolio/thumbs/trad-05.jpg",
      description: "A beaming Ghanaian bride adorned in custom purple hand-beaded engagement lace, paired with vibrant orchid lids and glossy caramel lips.",
      tag: "Ghanaian Engagement"
    },
    {
      id: "trad-06",
      title: "Opulent Mother of the Bride / Reception Glam",
      category: "traditional",
      categoryLabel: "Traditional Wedding",
      image: "assets/images/portfolio/traditional/trad-06.jpg",
      thumbnail: "assets/images/portfolio/thumbs/trad-06.jpg",
      description: "Gilded throne elegance featuring a rich plum lip, sculpted eyebrows, and refined evening bridal glam.",
      tag: "Reception Glam"
    },
    {
      id: "trad-07",
      title: "Intricate Kente Bridal Beauty",
      category: "traditional",
      categoryLabel: "Traditional Wedding",
      image: "assets/images/portfolio/traditional/trad-07.jpg",
      thumbnail: "assets/images/portfolio/thumbs/trad-07.jpg",
      description: "Bespoke bridal styling tailored to vibrant hand-woven Ghanaian Kente tones.",
      tag: "Kente Glam"
    },
    {
      id: "trad-08",
      title: "Traditional Engagement Glow",
      category: "traditional",
      categoryLabel: "Traditional Wedding",
      image: "assets/images/portfolio/traditional/trad-08.jpg",
      thumbnail: "assets/images/portfolio/thumbs/trad-08.jpg",
      description: "Flawless skin-first makeup designed for extended day-to-night traditional festivities.",
      tag: "Engagement"
    },
    {
      id: "trad-09",
      title: "Regal Akan Splendor",
      category: "traditional",
      categoryLabel: "Traditional Wedding",
      image: "assets/images/portfolio/traditional/trad-09.jpg",
      thumbnail: "assets/images/portfolio/thumbs/trad-09.jpg",
      description: "Traditional celebration glam accented with gold accessories and precision eye artistry.",
      tag: "Akan Tradition"
    },
    {
      id: "white-11",
      title: "Golden Starburst Radiance",
      category: "traditional",
      categoryLabel: "Traditional Wedding",
      image: "assets/images/portfolio/white-wedding/white-11.jpg",
      thumbnail: "assets/images/portfolio/thumbs/white-11.jpg",
      description: "Sun-kissed glow with sculpted cheekbones, finished with statement gold earrings and rich beaded detailing.",
      tag: "Traditional Glam"
    },
    {
      id: "trad-12",
      title: "Gilded Kente Glamour",
      category: "traditional",
      categoryLabel: "Traditional Wedding",
      image: "assets/images/portfolio/traditional/trad-12.jpg",
      thumbnail: "assets/images/portfolio/thumbs/trad-12.jpg",
      description: "Molten gold eyes and a soft matte lip that complement vibrant, sequinned traditional attire.",
      tag: "Gold Eye Artistry"
    },

    // White Wedding
    {
      id: "white-01",
      title: "The Timeless Aisle Glow",
      category: "white-wedding",
      categoryLabel: "White Wedding",
      image: "assets/images/portfolio/white-wedding/white-01.jpg",
      thumbnail: "assets/images/portfolio/thumbs/white-01.jpg",
      description: "Luminous dewy skin, champagne shimmer lids, fluttery lashes, and a sculpted ombré chocolate lip paired with pearl earrings.",
      tag: "Aisle Perfection"
    },
    {
      id: "white-02",
      title: "Lace & Radiance",
      category: "white-wedding",
      categoryLabel: "White Wedding",
      image: "assets/images/portfolio/white-wedding/white-02.jpg",
      thumbnail: "assets/images/portfolio/thumbs/white-02.jpg",
      description: "Joyful bride in hand-beaded lace gown, showcasing glass skin, champagne shimmer, and a radiant smile.",
      tag: "Bridal Gown"
    },
    {
      id: "white-03",
      title: "Modern Minimalist Bride",
      category: "white-wedding",
      categoryLabel: "White Wedding",
      image: "assets/images/portfolio/white-wedding/white-03.jpg",
      thumbnail: "assets/images/portfolio/thumbs/white-03.jpg",
      description: "Editorial bridal portrait emphasizing soft blush tones, clean liner, and healthy lit-from-within glow.",
      tag: "Veil Portrait"
    },
    {
      id: "white-04",
      title: "Pure Joy & Crystal Sparkle",
      category: "white-wedding",
      categoryLabel: "White Wedding",
      image: "assets/images/portfolio/white-wedding/white-04.jpg",
      thumbnail: "assets/images/portfolio/thumbs/white-04.jpg",
      description: "Flawless matte-velvet complexion with fluttery wispy lashes and glossy nude lips.",
      tag: "Church Ceremony"
    },
    {
      id: "white-05",
      title: "Morning-Of Robe Serenity",
      category: "white-wedding",
      categoryLabel: "White Wedding",
      image: "assets/images/portfolio/white-wedding/white-05.jpg",
      thumbnail: "assets/images/portfolio/thumbs/white-05.jpg",
      description: "Getting ready in luxury: bridal pampering session revealing a smooth, hydrated complexion and relaxed bride.",
      tag: "Morning Prep"
    },
    {
      id: "white-08",
      title: "Fresh Botanical Bride",
      category: "white-wedding",
      categoryLabel: "White Wedding",
      image: "assets/images/portfolio/white-wedding/white-08.jpg",
      thumbnail: "assets/images/portfolio/thumbs/white-08.jpg",
      description: "Clean, ultra-natural skin texture, tightlined winged eyes, and luminous peach-rose gloss against white hydrangeas.",
      tag: "Natural Glam"
    },
    {
      id: "trad-10",
      title: "Pearls & Veil Elegance",
      category: "white-wedding",
      categoryLabel: "White Wedding",
      image: "assets/images/portfolio/traditional/trad-10.jpg",
      thumbnail: "assets/images/portfolio/thumbs/trad-10.jpg",
      description: "Classic bridal finesse — luminous skin, defined lashes and a soft lip framed by a sweeping veil and pearls.",
      tag: "Veil Moment"
    },
    {
      id: "bride-ring-flowers",
      title: "Ring & Roses",
      category: "white-wedding",
      categoryLabel: "White Wedding",
      image: "assets/images/portfolio/white-wedding/bride-ring-flowers.jpg",
      thumbnail: "assets/images/portfolio/thumbs/bride-ring-flowers.jpg",
      description: "A joyful, camera-ready bridal glow captured in a candid moment with her bouquet.",
      tag: "Bridal Portrait"
    },
    {
      id: "bridal-glam-gold-eyes",
      title: "Gilded Bridal Glam",
      category: "white-wedding",
      categoryLabel: "White Wedding",
      image: "assets/images/portfolio/white-wedding/bridal-glam-gold-eyes.jpg",
      thumbnail: "assets/images/portfolio/thumbs/bridal-glam-gold-eyes.jpg",
      description: "Warm metallic lids and flawless complexion paired with a statement diamond necklace.",
      tag: "Bridal Glam"
    },
    {
      id: "modern-glam-offshoulder",
      title: "Modern Off-Shoulder Bride",
      category: "white-wedding",
      categoryLabel: "White Wedding",
      image: "assets/images/portfolio/white-wedding/modern-glam-offshoulder.jpg",
      thumbnail: "assets/images/portfolio/thumbs/modern-glam-offshoulder.jpg",
      description: "Sleek, editorial-inspired bridal beauty designed to glow from ceremony to reception.",
      tag: "Modern Bride"
    },
    {
      id: "bride-robe-morning",
      title: "Wedding Morning Calm",
      category: "white-wedding",
      categoryLabel: "White Wedding",
      image: "assets/images/portfolio/white-wedding/bride-robe-morning.jpg",
      thumbnail: "assets/images/portfolio/thumbs/bride-robe-morning.jpg",
      description: "A fresh, radiant base applied in the calm of the bridal suite before the big moment.",
      tag: "Wedding Morning"
    },
    {
      id: "white-12",
      title: "Joyful Robe Reveal",
      category: "white-wedding",
      categoryLabel: "White Wedding",
      image: "assets/images/portfolio/white-wedding/white-12.jpg",
      thumbnail: "assets/images/portfolio/thumbs/white-12.jpg",
      description: "Soft, glowing skin and a natural lip for a bride who wanted to look like herself — only more radiant.",
      tag: "Getting Ready"
    },
    {
      id: "white-09",
      title: "Sculpted Satin Glow",
      category: "white-wedding",
      categoryLabel: "White Wedding",
      image: "assets/images/portfolio/white-wedding/white-09.jpg",
      thumbnail: "assets/images/portfolio/thumbs/white-09.jpg",
      description: "Defined brows, lifted lashes and a satin finish that holds beautifully under camera flash.",
      tag: "Flash-Proof Finish"
    },
    {
      id: "trad-11",
      title: "Skin-First Natural Bride",
      category: "white-wedding",
      categoryLabel: "White Wedding",
      image: "assets/images/portfolio/traditional/trad-11.jpg",
      thumbnail: "assets/images/portfolio/thumbs/trad-11.jpg",
      description: "Light coverage, hydrated skin and barely-there colour — proof that less can be truly luxurious.",
      tag: "Natural Glow"
    },

    // Fashion & Editorial
    {
      id: "edit-01",
      title: "Warm Bronze & Gold Choker",
      category: "editorial",
      categoryLabel: "Fashion & Editorial",
      image: "assets/images/portfolio/editorial/edit-01.jpg",
      thumbnail: "assets/images/portfolio/thumbs/edit-01.jpg",
      description: "High-fashion editorial beauty shoot with rich bronze shoulder highlights, deep berry gloss, and sultry smokey eyes.",
      tag: "Editorial Beauty"
    },
    {
      id: "edit-03",
      title: "Gilded Sunset Glamour",
      category: "editorial",
      categoryLabel: "Fashion & Editorial",
      image: "assets/images/portfolio/editorial/edit-03.jpg",
      thumbnail: "assets/images/portfolio/thumbs/edit-03.jpg",
      description: "Champagne gold inner corner pop with sleek winged eyeliner and dusty rose lips.",
      tag: "Evening Glam"
    },
    {
      id: "edit-05",
      title: "Red Carpet Sophistication",
      category: "editorial",
      categoryLabel: "Fashion & Editorial",
      image: "assets/images/portfolio/editorial/edit-05.jpg",
      thumbnail: "assets/images/portfolio/thumbs/edit-05.jpg",
      description: "Chic evening makeup created for gala and milestone celebrations.",
      tag: "Red Carpet"
    },
    {
      id: "edit-06",
      title: "Luminous Melanin Radiance",
      category: "editorial",
      categoryLabel: "Fashion & Editorial",
      image: "assets/images/portfolio/editorial/edit-06.jpg",
      thumbnail: "assets/images/portfolio/thumbs/edit-06.jpg",
      description: "Demonstration of skin undertone mastering with zero gray cast or ashy foundation finish.",
      tag: "Undertone Mastery"
    },
    {
      id: "edit-08",
      title: "Blush Sequin Soirée",
      category: "editorial",
      categoryLabel: "Fashion & Editorial",
      image: "assets/images/portfolio/editorial/edit-08.jpg",
      thumbnail: "assets/images/portfolio/thumbs/edit-08.jpg",
      description: "Rosy, radiant glam to match a shimmering blush dress and an all-night celebration.",
      tag: "Evening Glam"
    },
    {
      id: "edit-09",
      title: "Monochrome Muse",
      category: "editorial",
      categoryLabel: "Fashion & Editorial",
      image: "assets/images/portfolio/editorial/edit-09.jpg",
      thumbnail: "assets/images/portfolio/thumbs/edit-09.jpg",
      description: "Clean, sculpted skin and polished neutrals designed for striking studio portraits.",
      tag: "Studio Portrait"
    },
    {
      id: "edit-10",
      title: "Golden Hour Glam",
      category: "editorial",
      categoryLabel: "Fashion & Editorial",
      image: "assets/images/portfolio/editorial/edit-10.jpg",
      thumbnail: "assets/images/portfolio/thumbs/edit-10.jpg",
      description: "Warm bronzed eyes and a glossy nude lip that catch the light from every angle.",
      tag: "Golden Hour"
    },
    {
      id: "edit-11",
      title: "Florals & Flush",
      category: "editorial",
      categoryLabel: "Fashion & Editorial",
      image: "assets/images/portfolio/editorial/edit-11.jpg",
      thumbnail: "assets/images/portfolio/thumbs/edit-11.jpg",
      description: "A fresh, flushed look with soft definition — perfect for daytime celebrations.",
      tag: "Day Glam"
    },
    {
      id: "edit-12",
      title: "Sunshine Statement",
      category: "editorial",
      categoryLabel: "Fashion & Editorial",
      image: "assets/images/portfolio/editorial/edit-12.jpg",
      thumbnail: "assets/images/portfolio/thumbs/edit-12.jpg",
      description: "Bright, glowing skin and graphic lashes paired with bold floral statement earrings.",
      tag: "Statement Beauty"
    },
    {
      id: "white-10",
      title: "Power Suit Polish",
      category: "editorial",
      categoryLabel: "Fashion & Editorial",
      image: "assets/images/portfolio/white-wedding/white-10.jpg",
      thumbnail: "assets/images/portfolio/thumbs/white-10.jpg",
      description: "Sharp, confident glam created for a sleek tailored look and brand photography.",
      tag: "Branding Shoot"
    },
    {
      id: "edit-13",
      title: "Feathered Silver Editorial",
      category: "editorial",
      categoryLabel: "Fashion & Editorial",
      image: "assets/images/portfolio/editorial/edit-13.jpg",
      thumbnail: "assets/images/portfolio/thumbs/edit-13.jpg",
      description: "Smoky, silver-toned eyes and sculpted contours for a high-fashion feathered shoot.",
      tag: "Fashion Editorial"
    }
  ],

  videos: [
    {
      id: "vid-01",
      title: "Jessica — Intentional Bridal Details",
      caption: "From reference pictures to tiny details — intentional, timeless bridal beauty.",
      videoSrc: "assets/videos/reel-01.mp4",
      poster: "assets/images/portfolio/white-wedding/white-05.jpg"
    },
    {
      id: "vid-02",
      title: "Before & After Bridal Magic",
      caption: "A stunning morning-of transformation bringing quiet luxury and confidence to life.",
      videoSrc: "assets/videos/reel-02.mp4",
      poster: "assets/images/portfolio/white-wedding/white-01.jpg"
    },
    {
      id: "vid-03",
      title: "Sanaa — Skin-Like Bridal Finish",
      caption: "Client brief: 'I want skinlike makeup for my big day.' Delivered: light, hydrating, radiant glow.",
      videoSrc: "assets/videos/reel-05.mp4",
      poster: "assets/images/portfolio/white-wedding/white-06.jpg"
    },
    {
      id: "vid-04",
      title: "Before & After — The Full Transformation",
      caption: "Bare skin to sculpted, radiant glam — watch every step of the reveal come together.",
      videoSrc: "assets/videos/reel-04.mp4",
      poster: "assets/images/posters/reel-04.jpg"
    },
    {
      id: "vid-05",
      title: "Dede — Rare Beauty Glow",
      caption: "Flushed cheeks, soft definition and a natural-hair moment that lets her joy shine through.",
      videoSrc: "assets/videos/reel-03.mp4",
      poster: "assets/images/posters/reel-03.jpg"
    }
  ],

  testimonials: [
    {
      quote: "Abyna didn’t just do my wedding makeup — she brought an incredible aura of peace to our entire bridal suite. My makeup survived 34-degree Accra heat, our church ceremony, and a wild reception dance without moving an inch!",
      client: "Akua & Kojo",
      event: "Traditional & White Wedding",
      location: "Kempinski Hotel Gold Coast City, Accra",
      rating: 5
    },
    {
      quote: "I was terrified of looking unrecognizable or having cakey foundation under the photographer’s flashes. Abyna gave me the most luminous, skin-like finish I’ve ever experienced. My husband could not stop staring at me all day.",
      client: "Dr. Jessica Mensah",
      event: "White Wedding Ceremony",
      location: "Peduase Valley Resort, Aburi",
      rating: 5
    },
    {
      quote: "The best decision of my wedding planning. Abyna was 15 minutes early, kept everyone to schedule, and made my traditional Northern Ghanaian henna and gold look like royalty. Book her the moment you get engaged!",
      client: "Fatima Al-Hassan",
      event: "Islamic Bridal Ceremony",
      location: "East Legon, Accra",
      rating: 5
    },
    {
      quote: "As someone who rarely wears makeup, Abyna listened so attentively during our bridal preview. She enhanced my eyes, perfected my skin tone without altering my complexion, and gave me so much confidence.",
      client: "Nana Yaa Osei",
      event: "Intimate Wedding & Reception",
      location: "Cantonments, Accra",
      rating: 5
    }
  ],

  faqs: [
    {
      category: "Booking & Retainers",
      question: "How do I officially secure my wedding date with Maquillage by Abyna?",
      answer: "To ensure exclusivity and peak dedication, we only take a limited number of brides per weekend. A non-refundable 50% booking retainer along with a signed bridal contract is required to officially lock in your date. The remaining balance is due 7 days prior to your wedding day."
    },
    {
      category: "Booking & Retainers",
      question: "How far in advance should I book my bridal makeup?",
      answer: "We recommend booking between 3 to 9 months in advance, especially for popular Ghanaian wedding months (April, August, November, and December). Inquiries are accepted on a first-come, first-served basis upon receipt of retainer."
    },
    {
      category: "Travel & Location",
      question: "Do you travel to venues or hotel suites on the wedding morning?",
      answer: "Yes! All bridal services are on-location. We travel directly to your hotel suite, private residence, or bridal preparation venue across Accra, Tema, and surrounding areas. For events within central Accra (Airport Residential, Cantonments, East Legon, Labone), travel fees are included or minimal."
    },
    {
      category: "Travel & Location",
      question: "Do you travel outside Accra or internationally for destination weddings?",
      answer: "Absolutely. Abyna regularly travels nationwide (Kumasi, Takoradi, Sunyani, Aburi) as well as across West Africa, the UK, and destination spots worldwide. Travel, flight tickets (where applicable), and secure lodging are factored into custom destination quotes."
    },
    {
      category: "Trials & Morning Prep",
      question: "When should I schedule my bridal preview (trial session)?",
      answer: "We recommend scheduling your bridal preview 4 to 8 weeks before the wedding date. If you have your bridal gown fittings or traditional attire ready, scheduling on the same day allows you to see the complete ensemble come together."
    },
    {
      category: "Trials & Morning Prep",
      question: "How much time is allocated for bridal glam on the wedding morning?",
      answer: "We allocate 1.5 to 2 hours for the bride. This includes thorough skincare preparation, bespoke application, body glow, and final veil/accessory placement. For bridal party members, we budget approximately 45 minutes per person."
    },
    {
      category: "Trials & Morning Prep",
      question: "What skincare preparation should I do before the wedding day?",
      answer: "Drink plenty of water in the weeks leading up to your date, keep skin well-moisturized, and avoid starting aggressive new chemical peels or harsh facials within 2 weeks of the wedding. On the morning of, simply cleanse, moisturize with your daily gentle cream, and avoid heavy sunscreens that cause camera flashback."
    },
    {
      category: "Policies & Terms",
      question: "What is your cancellation and rescheduling policy?",
      answer: "If you need to reschedule your wedding date due to unforeseen circumstances, your retainer may be transferred to a new date subject to Abyna’s availability. Cancellations forfeit the initial retainer as that date was held exclusively for you."
    }
  ],

  courses: [
    {
      title: "Bridal Artistry Masterclass (Professional)",
      type: "Intensive 3-Day Course · Accra",
      audience: "For aspiring and working makeup artists wanting to master luxury bridal techniques.",
      description: "A comprehensive, high-intensity masterclass covering humidity-proof skin prep, undertone mastery for deep skin, speed & timing management, bridal contract drafting, lighting and camera-ready photography.",
      features: [
        "Live model practical demonstrations",
        "Color theory and shade-matching deep melanin complexions",
        "Kente, veil, and bridal hair synchronization",
        "Social media portfolio lighting & 4K camera reels",
        "Comprehensive student manual & Certificate of Completion",
        "Post-course 1-month WhatsApp mentorship"
      ],
      price: "GHS 3,500",
      cta: "Enroll in Next Cohort"
    },
    {
      title: "Master Your Own Face (Personal 1-on-1)",
      type: "Private 1-Day Workshop · Studio",
      audience: "For everyday women, brides-to-be, and professionals who desire effortless personal beauty.",
      description: "Learn how to expertly highlight your own features, choose the right foundation shade, achieve clean eyebrows, and create a 15-minute everyday polished look that easily transitions into evening glam.",
      features: [
        "Personal makeup bag audit & product decluttering",
        "Hands-on 'half-face' technique: Abyna does one side, you master the other",
        "Custom product recommendation shopping list within your budget",
        "Eyebrow sculpting and effortless eyeliner masterclass",
        "Day-to-night transformation tricks"
      ],
      price: "GHS 1,500",
      cta: "Book Private Workshop"
    }
  ]
};

// Export to window for global access across scripts
if (typeof window !== "undefined") {
  window.SITE_CONFIG = SITE_CONFIG;
}
