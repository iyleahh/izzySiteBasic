// Central content/configuration file.
// Edit this file to change the company details, service cards, pricing,
// production capabilities, testimonials, FAQs, and contact information.

const asset = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;

export const siteData = {
  brand: {
    name: 'IPSY Productions',
    shortName: 'IPSY',
    tagline: 'Professional Sound. Powerful Impact.',
    subheading:
      'Professional audio engineering, equipment rentals, studio time, lighting, and LED wall solutions for events and productions of every scale.',
    logo: asset('/assets/ClearLogo.png'),
  },

  // Replace these placeholders before publishing.
  contact: {
    email: 'bookings@yourdomain.com',
    phone: '(000) 000-0000',
    instagram: '#',
    tiktok: '#',
    serviceArea: 'Available for local productions and destination events',
  },

  navigation: [
    { label: 'Home', href: '#home' },
    { label: 'Services', href: '#services' },
    { label: 'Capabilities', href: '#capabilities' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'About', href: '#about' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Contact', href: '#contact' },
  ],

  eventTypes: [
    'Weddings',
    'Quinceañeras',
    'Indian Events',
    'Mexican Events',
    'Arab Events',
    'Country Events',
    'Corporate Events',
    'Private Events',
  ],

  serviceTypes: [
    'Live Sound Engineering',
    'Audio Equipment Rental',
    'Studio Time',
    'Lighting Production',
    'LED Wall Rental',
    'DJ / Playback Support',
    'Custom Production Package',
  ],

  stats: [
    { value: '6', label: 'core production services' },
    { value: 'All', label: 'event styles supported' },
    { value: '1', label: 'technical production partner' },
  ],

  services: [
    {
      icon: 'mixer',
      title: 'Live Sound Engineering',
      description:
        'System design, room tuning, signal flow, sound checks, and live mixing that keep every microphone, track, and performer clear from start to finish.',
      tags: ['FOH mixing', 'Monitor support', 'System tuning'],
    },
    {
      icon: 'case',
      title: 'Audio Equipment Rental',
      description:
        'Professional speakers, subwoofers, mixers, wireless microphones, stands, cabling, and playback systems available as dry rentals or supported packages.',
      tags: ['Speakers', 'Mixers', 'Wireless microphones'],
    },
    {
      icon: 'studio',
      title: 'Studio Time',
      description:
        'A focused recording environment for vocals, music, podcasts, voiceovers, mixing, and production sessions with engineering support available.',
      tags: ['Recording', 'Mixing', 'Voiceover & podcast'],
    },
    {
      icon: 'light',
      title: 'Lighting Production',
      description:
        'Uplighting, stage washes, dance-floor lighting, spotlights, and programmable lighting looks designed around the room and production schedule.',
      tags: ['Uplighting', 'Stage lighting', 'Programmed scenes'],
    },
    {
      icon: 'wall',
      title: 'LED Wall Rental',
      description:
        'High-impact LED video walls for presentations, live camera feeds, branded visuals, slideshows, performances, and immersive event backdrops.',
      tags: ['High-resolution panels', 'Content playback', 'On-site support'],
    },
    {
      icon: 'headphones',
      title: 'DJ & Playback Support',
      description:
        'Reliable playback, DJ system integration, clean transitions, cue support, and audio reinforcement for professional DJs, performers, and event programs.',
      tags: ['DJ systems', 'Playback routing', 'Performance support'],
    },
  ],

  capabilities: [
    {
      eyebrow: 'Clear speech. Powerful music.',
      title: 'Live Event Audio',
      copy: 'Scaled sound systems, wireless microphones, stage inputs, room tuning, and live engineers for weddings, concerts, conferences, and private productions.',
      className: 'experience--gold',
    },
    {
      eyebrow: 'Record with confidence.',
      title: 'Studio Sessions',
      copy: 'Book recording time for vocals, instruments, podcasts, voiceovers, mixing, editing, and creative production with technical support when needed.',
      className: 'experience--magenta',
    },
    {
      eyebrow: 'Professional gear. Flexible terms.',
      title: 'Equipment Rentals',
      copy: 'Rent individual components or a complete system. Delivery, setup, teardown, and an on-site technician can be added to the rental plan.',
      className: 'experience--violet',
    },
    {
      eyebrow: 'Visuals built to command attention.',
      title: 'LED Wall & Video',
      copy: 'Display live feeds, presentations, custom motion graphics, sponsor content, and event visuals on a bright modular LED wall.',
      className: 'experience--red',
    },
    {
      eyebrow: 'Shape the room with light.',
      title: 'Lighting Systems',
      copy: 'Create polished stage looks, dramatic entrances, ambient color, dance-floor energy, and consistent lighting scenes throughout the production.',
      className: 'experience--blue',
    },
    {
      eyebrow: 'Built for every culture and format.',
      title: 'Multicultural Events',
      copy: 'Technical production for Indian, Mexican, Arab, country, quinceañera, wedding, corporate, and private events without treating any celebration as one-size-fits-all.',
      className: 'experience--amber',
    },
  ],

  packages: [
    {
      name: 'Silver Package',
      kicker: 'Sweet 16s, small weddings, private events, and intimate receptions',
      price: 'Starting at $2,200',
      description: 'Recommended coverage: up to 150–250 guests.',
      features: [
        'Audio — X32 Rack Digital Console',
        '2 × RCF NXL 44 MKII',
        '2 × RCF SUB 8008-AS',
        '2 × LD Systems 10" Stage Monitors',
        'Complete microphone package for live bands',
        'Full drum kit',
        'Production — Professional Sound Engineer',
        'Delivery, setup, and teardown',
        'Up to 8 hours of service',
      ],
    },
    {
      name: 'Gold Package',
      kicker: 'Quinceañeras, weddings, medium receptions, and banquet halls',
      price: 'Starting at $3,500',
      featured: true,
      description: 'Recommended coverage: 300–450 guests.',
      features: [
        'Audio — Midas M32R Digital Console',
        '2 × RCF NXL 44 MKII',
        '4 × RCF SUB 8008-AS',
        '4 × LD Systems 10" Stage Monitors',
        'Complete microphone package for full live bands',
        'Full drum kit',
        'Lighting — 2 × 8\' Truss',
        '4 × 295W Beam Moving Head Fixtures',
        'Production — Professional Sound Engineer',
        'Lighting Operator',
        'Delivery, setup, and teardown',
        'Up to 10 hours of service',
      ],
    },
    {
      name: 'Platinum Package',
      kicker: 'Luxury weddings, large quinceañeras, upscale receptions, and ballroom events',
      price: 'Starting at $5,000',
      description: 'Recommended coverage: 500–800 guests.',
      features: [
        'Audio — Midas M32R Digital Console',
        'X32 Rack Monitor System',
        '4 × RCF NXL 44 MKII',
        '4 × RCF SUB 8008-AS',
        '4 × LD Systems 10" Stage Monitors',
        'Complete microphone package for full live bands',
        'Full drum kit',
        'Lighting — 4 × 8\' Truss',
        '6 × 295W Beam Moving Head Fixtures',
        '4 × Betopper LF2405 Wash Lights',
        'Full stage lighting design',
        'Production — Front of House Engineer',
        'Monitor Engineer and Lighting Operator',
        'Delivery, setup, and teardown',
        'Up to 12 hours of service',
      ],
    },
    {
      name: 'Festival Production Package',
      kicker: 'Outdoor festivals, concerts, cultural events, community events, and large productions',
      price: 'Starting at $7,000+',
      description: 'Recommended coverage: 500–1,000 attendees, depending on venue layout, outdoor conditions, stage placement, and event requirements.',
      features: [
        'Audio — Midas M32R Front of House Console',
        'X32 Rack Monitor Mixing System',
        '4 × RCF NXL 44 MKII',
        '4 × RCF SUB 8008-AS',
        '4 × LD Systems 10" Stage Monitors',
        '2 × Side Fill Monitor Systems',
        'Complete microphone package and full drum kit',
        'Stage & Rigging — 2 × Line Array Lift Towers',
        '4 × 8\' Truss Sections',
        'Professional speaker deployment',
        'Lighting — 6 × 295W Beam Moving Head Fixtures',
        '4 × Betopper LF2405 Wash Lights',
        'Full stage lighting design',
        'Crew — Front of House Engineer',
        'Monitor Engineer and Lighting Operator',
        'Load-in, setup, and soundcheck',
        'Event technical support and complete teardown',
      ],
    },
    {
      name: 'Mobile Stage Trailer',
      kicker: 'Optional production add-on',
      price: 'Starting at $2,500+',
      description: 'A mobile stage solution with delivery and complete setup support.',
      features: [
        'Mobile stage trailer',
        'Delivery',
        'Setup and teardown',
        'Pricing varies by stage size',
        'Pricing varies by location and access requirements',
        'Pricing varies by event duration',
        'Additional staging needs are quoted separately',
      ],
    },
    {
      name: 'LED Video Wall Upgrade',
      kicker: 'Weddings, quinceañeras, festivals, concerts, and corporate events',
      price: '6\' × 13\' LED Wall — $2,000',
      description: 'Ideal for live camera feeds, band logos, sponsor graphics, wedding monograms, slideshows, and event visuals.',
      features: [
        '6\' × 13\' LED display',
        'Video processor',
        'Basic setup and configuration',
        'Live camera feed ready',
        'Band logos and sponsor graphics',
        'Wedding monograms',
        'Photo and video slideshows',
        'Additional charges may apply for custom graphics',
        'Larger LED configurations are available',
      ],
    },
  ],

  process: [
    {
      number: '01',
      title: 'Share the technical brief',
      copy: 'Tell us the venue, date, audience size, services needed, performers, input requirements, studio goals, and visual-production needs.',
    },
    {
      number: '02',
      title: 'Receive a system plan',
      copy: 'We define the equipment, staffing, power, signal flow, room coverage, LED configuration, schedule, and rental logistics.',
    },
    {
      number: '03',
      title: 'Deploy, test, and operate',
      copy: 'The system is delivered, installed, tested, tuned, and operated according to the agreed production plan.',
    },
  ],

  about: {
    eyebrow: 'Technical production without the guesswork',
    heading: 'Professional audio, lighting, and visual systems built around the job.',
    paragraphs: [
      'IPSY Productions provides audio engineering, professional equipment rentals, studio time, lighting, LED wall rentals, and production support for events and creative projects.',
      'The approach is technical, flexible, and detail-driven: understand the room, choose the right system, test every signal path, and deliver a polished experience that lets the client focus on the event or session.',
    ],
    values: ['Precise', 'Reliable', 'Flexible', 'Production-ready'],
  },

  testimonials: [
    {
      quote:
        'Add a client review that highlights sound clarity, fast setup, responsive communication, and how professionally the system was operated.',
      name: 'Client Name',
      event: 'Live Sound Production',
    },
    {
      quote:
        'Add a rental review that mentions clean equipment, reliable delivery, clear instructions, and a smooth pickup or teardown process.',
      name: 'Client Name',
      event: 'Equipment Rental',
    },
    {
      quote:
        'Add a review that highlights the LED wall, lighting design, studio session, or the impact of combining audio and visual production.',
      name: 'Client Name',
      event: 'Full Production Package',
    },
  ],

  faqs: [
    {
      question: 'Can I rent equipment without hiring an engineer?',
      answer:
        'Yes. Dry rentals can be offered for qualified clients, while delivery, setup, teardown, and on-site engineering can be added when the project needs technical support.',
    },
    {
      question: 'What is included with studio time?',
      answer:
        'Studio bookings can include the room, standard recording setup, monitoring, and playback. Engineering, editing, mixing, and specialized equipment can be added to the session quote.',
    },
    {
      question: 'Do you provide sound for cultural and multilingual events?',
      answer:
        'Yes. IPSY Productions supports weddings, quinceañeras, Indian, Mexican, Arab, country, corporate, and private events. The technical plan is built around the venue, program, performers, and audience—not a preset event template.',
    },
    {
      question: 'What do you need to quote an LED wall?',
      answer:
        'The most useful details are the desired screen size, indoor or outdoor location, viewing distance, content format, access and load-in path, power availability, event hours, and whether live video or camera feeds are required.',
    },
    {
      question: 'How far in advance should I reserve equipment or production services?',
      answer:
        'Reserve as early as possible once the date and venue are confirmed. Larger sound systems, LED walls, specialty lighting, and high-demand weekends may require more lead time.',
    },
    {
      question: 'Do you travel?',
      answer:
        'Yes. Out-of-area and destination productions can be supported. Travel, lodging, freight, local labor, and any locally sourced equipment are included in the custom quote when applicable.',
    },
  ],
};
