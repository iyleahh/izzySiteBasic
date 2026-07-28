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
      name: 'Audio Essentials',
      kicker: 'Clean, dependable sound',
      price: 'Custom quote',
      description: 'A focused live-audio package for smaller events, ceremonies, meetings, and straightforward production needs.',
      features: [
        'Professional speaker system',
        'Digital mixer and playback input',
        'Wireless microphone package',
        'Delivery, setup, and sound check',
        'Optional on-site audio engineer',
      ],
    },
    {
      name: 'Full Production',
      kicker: 'Audio, lighting, and visuals',
      price: 'Custom quote',
      featured: true,
      description: 'A complete technical-production package designed around the venue, audience, program, and visual goals.',
      features: [
        'Live sound engineering',
        'Expanded microphone and input package',
        'Lighting system and programmed looks',
        'LED wall or video display option',
        'Production timeline and technical plan',
        'On-site setup, operation, and teardown',
      ],
    },
    {
      name: 'Studio & Rentals',
      kicker: 'Flexible access to space and gear',
      price: 'Custom quote',
      description: 'Book studio time, rent equipment, or combine both for recording, content production, rehearsals, and off-site projects.',
      features: [
        'Hourly or session-based studio booking',
        'Recording and playback equipment',
        'Engineer add-on available',
        'Dry-rental or supported-rental options',
        'Delivery and pickup options',
        'Custom package for longer projects',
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
