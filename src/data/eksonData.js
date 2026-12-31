// Optional: paste your free Formspree / Web3Forms endpoints here to receive
// newsletter signups and contact inquiries directly in your inbox on GitHub Pages.
export const FORMS_CONFIG = {
  newsletterEndpoint: '',
  contactEndpoint: ''
};

export const CLIENTS = [
  { name: 'TAFE', logo: './assets/ekson/clients/tafe.png' },
  { name: 'Aramco', logo: './assets/ekson/clients/aramco.svg' },
  { name: 'Big Cloud', logo: './assets/ekson/clients/bigcloud.png' },
  { name: '3ON Group', logo: './assets/ekson/clients/3on-group.svg' },
  { name: 'Aldar Academy', logo: './assets/ekson/clients/aldar.png' },
  { name: 'Egypt Media Forum', logo: './assets/ekson/clients/emf.png' }
];

export const SOLUTIONS = [
  {
    slug: 'ekson-hub',
    name: 'EKSON Hub',
    shortDesc: 'AI Career & CTE VR Platform',
    category: 'Career & Technical Education (CTE)',
    tagline: 'Explore careers. Build real-world skills.',
    logo: './assets/ekson/brands/ekson-hub-logo.svg',
    image: './assets/ekson/brands/ekson-hub-showcase.jpg',
    shortParagraph:
      'EKSON Hub is EKSON’s AI-powered career development and technical education platform that brings immersive VR/WebXR career exploration, hands-on simulation across 50+ modules and 17 career clusters, and 24/7 personalized AI career coaching into one environment for schools, universities, and educators.',
    highlights: [
      '50+ interactive CTE simulation modules spanning 17 industry career clusters',
      '24/7 AI career coach informed by psychometric and skill-readiness data',
      'Live educator monitoring on VR headsets or zero-install WebXR browsers',
      'Designed with data privacy and education security practices in mind'
    ],
    websiteUrl: '/contact?subject=EKSON%20Hub%20Solution',
    websiteLabel: 'Inquire About EKSON Hub'
  },
  {
    slug: 'xabilitys',
    name: 'Xabilitys',
    shortDesc: 'Inclusive XR & AI Sign Avatar',
    category: 'Inclusive & Assistive Technology',
    tagline: 'Inclusive technology. Real independence.',
    logo: './assets/ekson/brands/xabilitys-logo-dark.png',
    image: './assets/ekson/brands/xabilitys-showcase.jpg',
    shortParagraph:
      'Powered by EKSON Technology, Xabilitys creates accessible VR, AI communication, and adaptive hardware solutions for People of Determination, combining real-time two-way AI Sign Avatars and wheelchair-accessible 2DOF/3DOF motion simulators to remove physical and communication barriers.',
    highlights: [
      'Two-way AI Sign Avatar translating between sign language, speech, and text in real time',
      'Adaptive 2DOF and 3DOF wheelchair-accessible motion & off-road simulators',
      'Life-skills, social-skills, cognitive, and work-readiness VR experiences',
      'Hand-only and head-tracking controls with zero wheelchair transfer required'
    ],
    websiteUrl: 'https://xabilitys.com',
    websiteLabel: 'Visit Xabilitys Website'
  },
  {
    slug: 'spaces',
    name: 'EKSON Spaces',
    shortDesc: '1:1 Real Estate VR & WebXR',
    category: 'Real Estate & Architectural 3D/VR',
    tagline: 'Step inside your property at true 1:1 scale before it is built.',
    logo: './assets/ekson/brands/spaces-logo.webp',
    image: './assets/ekson/brands/spaces-showcase.jpg',
    shortParagraph:
      'EKSON Spaces transforms architectural blueprints for apartments, villas, penthouses, offices, and showrooms into detailed 3D environments, allowing prospective buyers and overseas investors to walk through fully furnished interiors at true 1:1 scale in VR headsets or directly in any browser via WebXR.',
    highlights: [
      'True-to-life 3D/VR recreation of residential and commercial properties',
      'Browser-based WebXR 360° walkthroughs with zero downloads or headsets needed',
      'Meta Quest VR headset support for true-scale architectural immersion',
      'Works on desktop, mobile, and showroom kiosks'
    ],
    websiteUrl: 'https://eksontech.com/spaces',
    websiteLabel: 'Visit EKSON Spaces Website'
  },
  {
    slug: 'guidesift',
    name: 'GuideSift',
    shortDesc: 'Guided SOP & Knowledge Sifting',
    category: 'Interactive Guidance & Knowledge Discovery',
    tagline: 'Turn complex documentation into instant, guided operational clarity.',
    logo: './assets/ekson/brands/guidesift-logo.svg',
    image: './assets/ekson/brands/guidesift-showcase.jpg',
    shortParagraph:
      'GuideSift is EKSON’s smart procedural guidance and knowledge-filtering solution designed to help technicians, students, and enterprise teams navigate dense SOPs, manuals, and compliance checklists, delivering clear, step-by-step interactive guidance right at the point of execution.',
    highlights: [
      'Transforms lengthy technical manuals and SOPs into step-by-step guided workflows',
      'AI-assisted semantic search and contextual decision trees for field operators',
      'Direct integration with EKSON VR procedures and Training Management Platforms',
      'Cuts onboarding time and reduces procedural errors on complex equipment'
    ],
    websiteUrl: '/contact?subject=GuideSift%20Solution',
    websiteLabel: 'Inquire About GuideSift'
  },
  {
    slug: 'kubix',
    name: 'Kubix',
    shortDesc: 'Interactive Event & Venue Tech',
    category: 'Immersive Event & Venue Technology',
    tagline: 'Make your exhibition booth or venue impossible to ignore.',
    logo: './assets/ekson/brands/kubix-logo.webp',
    logoWordmark: 'Kubix',
    image: './assets/ekson/brands/kubix-showcase.jpg',
    shortParagraph:
      'Kubix is EKSON Technology’s dedicated event-technology suite that turns exhibition booths, museums, and public venues into interactive brand activations, combining ActiveFloor projection zones, multi-user VR gaming, AI Voice Concierge kiosks, Indoor AR Navigation, and 360° Venue Tours.',
    highlights: [
      'ActiveFloor interactive floor games combining physical movement and learning',
      'Multi-user 6DoF VR gaming arenas with live spectator leaderboards',
      'AI Voice Concierge and branded kiosk mini-games for booth engagement',
      '8K 360° venue capture and indoor AR visitor wayfinding'
    ],
    websiteUrl: 'https://eksontech.com/kubix/',
    websiteLabel: 'Visit Kubix Website'
  }
];

export const SIMULATORS = [
  {
    id: 'apex-cockpit',
    tabLabel: 'Apex Cockpit',
    title: 'Apex Full-Motion Operator Cockpit',
    subtitle: 'Four-Corner Electric Actuation · Direct-Drive Control Suite',
    description:
      'Precision-machined aluminum and marine-navy steel cockpit driven by four vertical electric linear actuators. Paired with a frameless ultra-wide curved display and direct-drive force feedback for fleet driving, motorsport, and heavy-vehicle readiness.',
    image: './assets/ekson/simulators/ekson-pro-cockpit.jpg',
    alt: 'EKSON Apex full-motion driving and operator simulator cockpit in marine navy and brushed aluminum',
    specs: [
      { label: 'Degrees of Freedom', value: '3DOF / 4-Corner Active' },
      { label: 'Motion Axes', value: 'Pitch, Roll & Heave' },
      { label: 'Drive System', value: 'Electric Linear Actuators' },
      { label: 'Visual Rig', value: 'Ultra-Wide Curved / VR' }
    ],
    bullets: [
      'Modular aluminum extrusion chassis finished in marine navy and brushed steel',
      'Industrial direct-drive steering, load-cell pedals, and an adjustable seat with harness',
      'Integrated motion telemetry recording, replay, and automated fault diagnostics'
    ]
  },
  {
    id: 'compact-2dof',
    tabLabel: 'Compact 2DOF',
    title: 'Compact 2DOF Pitch & Roll Trainer',
    subtitle: 'Low-Profile Electric Deck · Classroom & Lab Footprint',
    description:
      'Space-efficient dual-actuator motion simulator engineered for multi-unit classrooms, driver-safety labs, and mobile deployments. Silent electric servo gearboxes eliminate hydraulic fluid, leaks, and heavy indoor maintenance.',
    image: './assets/ekson/simulators/ekson-2dof-platform.jpg',
    alt: 'EKSON Compact 2DOF pitch and roll electric motion simulator in bright engineering studio',
    specs: [
      { label: 'Degrees of Freedom', value: 'Two (2DOF)' },
      { label: 'Motion Axes', value: 'Pitch & Roll' },
      { label: 'Footprint', value: 'Single-Bay Lab Ready' },
      { label: 'Power', value: 'Single-Phase Electric' }
    ],
    bullets: [
      'Dual servo-driven push-rod linkages deliver crisp braking and cornering weight cues',
      'Powder-coated marine-navy frame with concealed braided cable management',
      'Rapid headset or desk-monitor pairing for high-throughput training cohorts'
    ]
  },
  {
    id: 'industrial-3dof',
    tabLabel: 'Industrial 3DOF Tripod',
    title: 'Industrial 3DOF Heavy-Duty Tripod Simulator',
    subtitle: 'Triangular Rotary Base · Crane, Aviation & Heavy Equipment',
    description:
      'Built for busy multi-shift training centers that need vertical heave alongside pitch and roll. Its wide three-arm rotary-actuator base supports dual industrial joysticks, custom operator consoles, and standalone VR integration.',
    image: './assets/ekson/simulators/ekson-3dof-tripod.jpg',
    alt: 'EKSON Industrial 3DOF tripod motion simulator with dual joysticks and VR mount in sunlit showroom',
    specs: [
      { label: 'Degrees of Freedom', value: 'Three (3DOF)' },
      { label: 'Motion Axes', value: 'Heave, Pitch & Roll' },
      { label: 'Control Mount', value: 'Dual Joysticks / Yoke / VR' },
      { label: 'Duty Cycle', value: 'Continuous Multi-Shift' }
    ],
    bullets: [
      'Three heavy-duty electric actuator arms engineered for clean, oil-free operation',
      'Swappable arm-mounted joystick pods configure quickly for cranes, loaders, or flight',
      'Calibrated Low / Medium / High motion cueing reduces trainee simulation fatigue'
    ]
  },
  {
    id: 'multi-crew',
    tabLabel: 'Multi-Seat Crew',
    title: 'Multi-Seat Crew Simulation Theater',
    subtitle: 'Four-Seat Synchronized Cabin · Panoramic Projection Arc',
    description:
      'Synchronized crew motion simulator resting on heavy electric linear actuators facing a curved panoramic projection screen. Built for coordinated maritime bridge drills, emergency evacuation briefings, and group public activations.',
    image: './assets/ekson/simulators/ekson-multi-crew.jpg',
    alt: 'EKSON Multi-seat crew motion simulator theater facing a curved panoramic display',
    specs: [
      { label: 'Capacity', value: '4 Seated Operators' },
      { label: 'Motion Axes', value: 'Synchronized 3DOF / 6-Leg' },
      { label: 'Display', value: 'Curved Panoramic Projection' },
      { label: 'Boarding', value: 'Raised Plinth + Side Rails' }
    ],
    bullets: [
      'Brushed-aluminum handrails, seats with restraints, and individual operator stations',
      'Wraparound visuals help the crew communicate within a shared scenario',
      'A central instructor console can pause sessions, inject faults, and export session logs'
    ]
  }
];

export const EVENTS = [
  {
    id: 'heliopolis-sporting-club',
    title: 'Heliopolis Sporting Club',
    category: 'Interactive Community Experience',
    logo: './assets/ekson/events/logos/heliopolis.png',
    summary:
      'We created engaging entertainment and simulation experiences for families and club members through live interactive VR and motion simulator activations.',
    details:
      'EKSON Technology deployed live motion simulator stations at Heliopolis Sporting Club, giving families, youth, and club members hands-on access to immersive VR and dynamic motion rides in a safe, operator-guided environment.',
    coverImage: './assets/ekson/events/heliopolis-1.jpg',
    photos: [
      './assets/ekson/events/heliopolis-1.jpg',
      './assets/ekson/events/heliopolis-2.jpg',
      './assets/ekson/events/heliopolis-3.jpg'
    ]
  },
  {
    id: 'malvern-college',
    title: 'Malvern College Egypt',
    category: 'Educational Technology Event',
    logo: './assets/ekson/events/logos/malvern.png',
    summary:
      'We showcased next-generation educational technology and STEM simulation solutions that enhanced student engagement through interactive VR and motion experiences.',
    details:
      'Partnering with Malvern College for an immersive educational technology showcase, EKSON demonstrated how VR labs, career exploration modules, and interactive simulation tools transform classroom STEM concepts into memorable hands-on learning.',
    coverImage: './assets/ekson/events/malvern-1.jpg',
    photos: [
      './assets/ekson/events/malvern-1.jpg',
      './assets/ekson/events/malvern-2.jpg'
    ]
  },
  {
    id: 'cairo-university',
    title: 'Cairo University',
    category: 'Academic & Innovation Showcase',
    logo: './assets/ekson/events/logos/cairo-university.png',
    summary:
      'We presented immersive XR technologies, engineering simulations, and interactive platforms that inspired students, faculty, and academic researchers.',
    details:
      'At Cairo University, EKSON Technology engaged engineering and technology students with live VR training workflows and hardware-integrated simulation demonstrations, strengthening industry-academia collaboration.',
    coverImage: './assets/ekson/events/cairo-1.jpg',
    photos: [
      './assets/ekson/events/cairo-1.jpg',
      './assets/ekson/events/cairo-2.jpg'
    ]
  },
  {
    id: 'premium-real-estate-expo',
    title: 'Premium Real Estate Expo',
    category: 'Interactive Real Estate Experience',
    logo: './assets/ekson/events/logos/real-estate-expo.png',
    summary:
      'We demonstrated architectural developments through immersive 360° VR tours and interactive 3D simulations powered by EKSON Spaces.',
    details:
      'Demonstrating EKSON Spaces on the exhibition floor, prospective property buyers walked through furnished apartments and villas at true 1:1 scale before construction completion, with simultaneous browser-ready 360° walkthroughs for remote investors.',
    coverImage: './assets/ekson/events/realestate-1.jpg',
    photos: [
      './assets/ekson/events/realestate-1.jpg',
      './assets/ekson/events/realestate-2.jpg',
      './assets/ekson/events/realestate-3.jpg'
    ]
  },
  {
    id: 'insomnia-egypt',
    title: 'Insomnia Egypt',
    category: 'Immersive Entertainment Activation',
    logo: './assets/ekson/events/logos/insomnia.png',
    summary:
      'We delivered high-throughput VR gaming and motion simulation attractions that engaged thousands of visitors at Egypt’s flagship gaming festival.',
    details:
      'At Insomnia Egypt, EKSON Technology showcased high-durability motion simulators and interactive VR gaming attractions built for continuous multi-day festival use with realistic, telemetry-driven motion feedback.',
    coverImage: './assets/ekson/events/insomnia-1.jpg',
    photos: [
      './assets/ekson/events/insomnia-1.jpg',
      './assets/ekson/events/insomnia-2.jpg'
    ]
  }
];

export const BLOG_POSTS = [
  {
    id: 'agritech-sustainability-leaders',
    type: 'visit',
    typeLabel: 'Official Visit',
    date: 'Jul 25, 2026',
    author: 'EKSON Team',
    readTime: '4 min read',
    title: 'EKSON Welcomes Sustainability Leaders to Drive AgriTech Innovation',
    excerpt:
      'EKSON Technology welcomed Hanaa Helmy and Rania Hafez to explore how VR simulation, smart equipment operation, and digital learning support sustainable agriculture.',
    image: './assets/ekson/blog/agritech.jpg',
    tags: ['AgriTech', 'Sustainability', 'Official Visit'],
    sections: [
      {
        heading: 'Advancing Sustainable Agriculture Through Innovation',
        paragraphs: [
          'At EKSON Technology, innovation becomes more impactful when aligned with sustainability and real-world workforce needs. We were honored to welcome sustainability leaders Hanaa Helmy and Rania Hafez for an exchange focused on AgriTech innovation and practical technical training.',
          'Our discussions centered on how advanced VR and simulation systems can support sustainable farming practices, workforce development, smart equipment operation, safety and risk reduction, data-driven decision-making, and efficient resource management.'
        ]
      },
      {
        heading: 'The Role of Immersive Technology in Agriculture',
        paragraphs: [
          'Immersive technologies, including Virtual Reality (VR), motion simulation, and interactive learning environments, provide safe and realistic scenarios where operators can master complex machinery and field procedures before stepping onto active agricultural sites.',
          'Welcoming leaders such as Hanaa Helmy and Rania Hafez reinforces our belief that partnerships between technology innovators, educational institutions, and sustainability champions create measurable long-term value.'
        ]
      }
    ]
  },
  {
    id: 'prof-mohamed-hagras-medical-sim',
    type: 'visit',
    typeLabel: 'Official Visit',
    date: 'Jul 7, 2026',
    author: 'EKSON Team',
    readTime: '5 min read',
    title: 'EKSON Welcomes Prof. Mohamed Hagras to Advance Medical Simulation',
    excerpt:
      'We were honored to host Prof. Dr. Mohamed Hagras, Head of the Cardiothoracic Surgery Department at Kasr Al Ainy, to explore immersive surgical and clinical VR training.',
    image: './assets/ekson/blog/hagras.jpg',
    tags: ['Medical Simulation', 'Kasr Al Ainy', 'Healthcare VR'],
    sections: [
      {
        heading: 'Driving the Next Generation of Healthcare Training',
        paragraphs: [
          'At EKSON Technology, innovation begins with collaboration. We were honored to welcome Prof. Dr. Mohamed Hagras, Head of the Cardiothoracic Surgery Department at Kasr Al Ainy, for an insightful visit focused on immersive medical education and simulation-based clinical training.',
          'Medical simulation allows students, residents, and surgeons to practice complex procedures without patient risk, improve clinical decision-making under realistic conditions, and build confidence through repetitive scenario-based learning.'
        ]
      },
      {
        heading: 'Immersive Technology Transforming Surgical Education',
        paragraphs: [
          'During the visit, Prof. Mohamed Hagras explored EKSON’s immersive healthcare solutions combining Virtual Reality (VR), interactive 3D clinical environments, checklist-driven competency evaluation, and real-time performance analytics.',
          'By integrating immersive simulation into surgical and medical programs, institutions can speed up clinical skill development, standardize assessment, and improve patient safety.'
        ]
      }
    ]
  },
  {
    id: '19-member-medical-delegation',
    type: 'visit',
    typeLabel: 'Official Visit',
    date: 'Jul 1, 2026',
    author: 'EKSON Team',
    readTime: '4 min read',
    title: 'EKSON Welcomes a 19-Member Medical Delegation',
    excerpt:
      'A distinguished delegation of 19 healthcare professionals visited EKSON headquarters to evaluate VR clinical simulation and competency-tracked medical training.',
    image: './assets/ekson/blog/medical-delegation.jpg',
    tags: ['Medical Delegation', 'Clinical Training', 'Healthcare'],
    sections: [
      {
        heading: 'Collaborative Innovation in Healthcare Education',
        paragraphs: [
          'As part of our commitment to advancing medical training, EKSON Technology hosted a distinguished medical delegation of 19 healthcare professionals at our headquarters in Cairo.',
          'Our engineering and instructional design teams demonstrated EKSON’s latest medical simulation platforms, VR procedural trainers, and structured clinical assessment workflows.'
        ]
      },
      {
        heading: 'Bridging Theory and Clinical Readiness',
        paragraphs: [
          'Discussions focused on overcoming real bottlenecks in clinical placements, giving trainees repeatable, risk-free hands-on practice while providing educators with consistent checklist tracking and cohort analytics.',
          'We look forward to establishing long-term collaborations with healthcare institutions to prepare the next generation of clinicians.'
        ]
      }
    ]
  },
  {
    id: 'kostis-moschonas-vasiliki-visit',
    type: 'visit',
    typeLabel: 'Official Visit',
    date: 'Jun 15, 2026',
    author: 'EKSON Team',
    readTime: '5 min read',
    title: 'EKSON Welcomes Kostis Moschonas and Vasiliki to Egypt',
    excerpt:
      'International guests Kostis Moschonas and Vasiliki visited EKSON Technology to experience our motion simulators, VR training workflows, and multidisciplinary engineering team.',
    image: './assets/ekson/blog/kostis-vasiliki.jpg',
    tags: ['International Partnership', 'Simulators', 'Official Visit'],
    sections: [
      {
        heading: 'Building Cross-Border Connections Through Innovation',
        paragraphs: [
          'We were honored to welcome Kostis Moschonas and Vasiliki to Egypt for a visit celebrating immersive technology, motion simulation, and international collaboration.',
          'During their tour, our guests explored EKSON’s core capabilities across Virtual Reality (VR) training, 2DOF and 3DOF motion simulation systems, custom software engineering, 3D content production, and enterprise learning platforms.'
        ]
      },
      {
        heading: 'Experiencing EKSON Simulators Firsthand',
        paragraphs: [
          'A highlight of the visit was stepping directly onto EKSON’s motion simulators to experience how synchronized physical motion and VR visuals improve skill retention and operator confidence.',
          'Meeting our multidisciplinary team of software engineers, 3D artists, and instructional designers reinforced our shared vision for scalable, cross-border immersive training.'
        ]
      }
    ]
  },
  {
    id: 'seo-vr-industrial-safety-roi',
    type: 'seo',
    typeLabel: 'Industry Guide',
    date: 'Aug 12, 2026',
    author: 'EKSON Engineering & Learning Lab',
    readTime: '6 min read',
    title: 'Why Immersive VR Safety Training Sticks: Better Retention and Safer Practice',
    excerpt:
      'How custom VR simulations cut training downtime, eliminate live-equipment hazards, and boost procedural retention across oil & gas, construction, and manufacturing.',
    image: './assets/ekson/services/highrisk-vr.jpg',
    tags: ['VR Safety Training', 'Industrial Safety', 'High-Risk Jobs'],
    sections: [
      {
        heading: 'The Limits of Slide-Based Safety Compliance',
        paragraphs: [
          'Traditional classroom briefings and static PDFs rarely prepare operators for high-stress, high-risk emergencies such as electrical switchgear faults, confined-space rescues, or offshore valve failures. Under pressure, muscle memory and spatial familiarity determine outcomes.',
          'Custom VR training recreates hazardous industrial environments at 1:1 scale, allowing technicians to rehearse emergency lock-out/tag-out, fire suppression, and heavy machinery inspection with zero physical risk or equipment downtime.'
        ]
      },
      {
        heading: 'Measurable Outcomes with Checklist & Telemetry Analytics',
        paragraphs: [
          'When paired with EKSON’s Training Management Platform, every VR session captures reaction latency, procedural sequence accuracy, hazard recognition rates, and pass/fail checklist scores, giving HSE and L&D leaders verifiable audit trails across every facility.'
        ]
      }
    ]
  },
  {
    id: 'seo-2dof-vs-3dof-motion-simulators',
    type: 'seo',
    typeLabel: 'Industry Guide',
    date: 'Aug 4, 2026',
    author: 'EKSON Simulation Systems',
    readTime: '7 min read',
    title: '2DOF vs. 3DOF Motion Simulators: Choosing the Right Platform for Driving, Aviation & Heavy Equipment',
    excerpt:
      'A practical engineering breakdown of pitch, roll, and vertical heave actuators, footprint constraints, cueing latency, and inclusive wheelchair-accessible rig design.',
    image: './assets/ekson/simulators/ekson-3dof-tripod.jpg',
    tags: ['2DOF vs 3DOF', 'Motion Simulator', 'Heavy Equipment'],
    sections: [
      {
        heading: 'Understanding Motion Degrees of Freedom (DOF)',
        paragraphs: [
          'A 2DOF motion simulator delivers pitch (braking/acceleration weight transfer) and roll (cornering tilt) on a compact footprint, ideal for entry-level driver training, rehabilitation clinics, and space-constrained venues.',
          'A 3DOF motion simulator adds vertical heave along the Z-axis, letting operators physically feel suspension impacts, road rumble, aircraft turbulence, and heavy-equipment bucket or crane drops synchronized directly to simulator telemetry.'
        ]
      },
      {
        heading: 'Electro-Mechanical Reliability & Inclusive Access',
        paragraphs: [
          'EKSON’s all-electric linear actuator simulators eliminate hydraulic leaks and heavy maintenance while supporting plug-and-play simulation compatibility, motion recording/replay, and step-free wheelchair-accessible decks.'
        ]
      }
    ]
  },
  {
    id: 'seo-training-management-platform',
    type: 'seo',
    typeLabel: 'Industry Guide',
    date: 'Jul 29, 2026',
    author: 'EKSON Platform Team',
    readTime: '5 min read',
    title: 'Simplifying Long, Complex Enterprise Training with a Unified VR Training Management Platform',
    excerpt:
      'How enterprises connect or consolidate fragmented learning tools and months-long shadowing with one Training Management Platform built for VR headsets, PDFs, and cohort analytics.',
    image: './assets/ekson/services/complex-lab.jpg',
    tags: ['Training Management Platform', 'VR LMS', 'Complex Training'],
    sections: [
      {
        heading: 'Shortening Long Onboarding and Consolidating Fragmented Tools',
        paragraphs: [
          'Complex industrial and clinical programs often stretch across months because trainees must wait for physical equipment availability, live instructors, and separate assessment spreadsheets.',
          'EKSON’s Training Management Platform unifies 360° VR video libraries, interactive 3D modules, reference PDFs, trainer-led live sessions, and trainee competency dashboards inside one browser-accessible system.'
        ]
      },
      {
        heading: 'From Practice Attempts to Placement Readiness',
        paragraphs: [
          'Instructors gain live visibility into active cohorts, automated rubric marking, and longitudinal progress reports, turning lengthy training cycles into repeatable, accredited enterprise readiness.'
        ]
      }
    ]
  },
  {
    id: 'seo-accessible-xr-ai-sign-avatar',
    type: 'seo',
    typeLabel: 'Industry Guide',
    date: 'Jul 18, 2026',
    author: 'Xabilitys by EKSON',
    readTime: '6 min read',
    title: 'Inclusive Technology & AI Sign Avatars: Making Simulation & Public Services Accessible for Everyone',
    excerpt:
      'How adaptive 2DOF/3DOF wheelchair simulators and real-time two-way AI sign language avatars remove physical and communication barriers across MENA and beyond.',
    image: './assets/ekson/brands/xabilitys-showcase.jpg',
    tags: ['Accessibility', 'AI Sign Avatar', 'Xabilitys'],
    sections: [
      {
        heading: 'Designing Without Transfers or Barriers',
        paragraphs: [
          'Across the Middle East, millions of people with mobility and sensory disabilities are routinely excluded from motorsport, adventure tourism, and hands-on career training. Powered by EKSON, Xabilitys builds wheelchair-accessible motion simulators with roll-on ramps, chest/lap stabilization, and hand-only telemetry controls.',
          'Users remain safely in their own wheelchairs while experiencing realistic 2DOF or 3DOF motion across driving, off-road exploration, and heritage VR tours.'
        ]
      },
      {
        heading: 'Two-Way AI Sign Language Translation',
        paragraphs: [
          'EKSON’s in-house AI Sign Avatar bridges spoken/written language and sign language in real time via camera vision and expressive 3D avatar rendering to support inclusive service centers, campuses, and public venues.'
        ]
      }
    ]
  }
];

export const COLLABORATORS = [
  'AccessAbilities Expo Dubai',
  'Arabian Travel Market (ATM Dubai)',
  'Cairo University',
  'Capital University',
  'Malvern College',
  'Faculty of Fine Arts',
  'EXPOTROF',
  'BME',
  'Nadd Alshiba PR & Event Management'
];

export const SERVICES = [
  {
    slug: 'custom-vr',
    idx: '01',
    shortTitle: 'Custom XR & VR',
    shortDesc: 'Tailor-made VR, AR & MR training',
    title: 'Custom XR & VR Development',
    tagline: 'Recreate complex real-world operations in safe immersive 3D.',
    image: './assets/ekson/services/hero-hv-tower-vr.jpg',
    secondaryImage: './assets/ekson/services/danger-underwater-welding.jpg',
    tags: 'Safety Training · Technical Skills · Custom Scenarios',
    overview:
      'EKSON Technology builds custom Virtual Reality (VR), Augmented Reality (AR), and Mixed Reality (MR) training simulations tailored to your facility, exact equipment models, and standard operating procedures. Trainees practice high-risk workflows safely, repeatedly, and measurably before touching live machinery.',
    capabilities: [
      {
        title: '1:1 Digital Facility Twin',
        desc: 'Accurate CAD/BIM-to-VR reconstruction of refineries, substations, clinical rooms, and construction sites.'
      },
      {
        title: 'Interactive Procedure Engines',
        desc: 'Step-by-step physics-enabled interactions supporting Lock-Out/Tag-Out (LOTO), tool handling, and fault diagnosis.'
      },
      {
        title: 'Multi-User Collaborative Drills',
        desc: 'Synchronized crews train together on coordinated emergency responses with live instructor observation.'
      },
      {
        title: 'Headset & WebXR Delivery',
        desc: 'Deployed on standalone VR headsets (Meta Quest / PICO), PC VR labs, and zero-install browser WebXR.'
      }
    ],
    workflow: [
      { step: '01', title: 'Discovery & SOP Mapping', desc: 'Capture procedures, hazard points, and scoring rubrics with your SMEs.' },
      { step: '02', title: '3D Environment & Interaction', desc: 'Build detailed 3D assets, equipment physics, and spatial audio cues.' },
      { step: '03', title: 'Validation & Calibration', desc: 'Field-test with instructors for ergonomics, comfort, and compliance accuracy.' },
      { step: '04', title: 'Deployment & Analytics', desc: 'Ship to headsets/WebXR with integrated Training Platform tracking.' }
    ],
    relatedIndustries: ['oil-gas', 'healthcare', 'construction']
  },
  {
    slug: 'motion-simulators',
    idx: '02',
    shortTitle: 'Motion Simulators',
    shortDesc: 'Cockpit, 2DOF, 3DOF & multi-seat',
    title: 'Motion Simulators',
    tagline: 'Precision electric motion simulators engineered for continuous professional use.',
    image: './assets/ekson/simulators/ekson-pro-cockpit.jpg',
    secondaryImage: './assets/ekson/simulators/ekson-3dof-tripod.jpg',
    tags: 'Physical Controls · Motion Feedback · Telemetry Sync',
    overview:
      'EKSON designs and delivers high-durability electromechanical motion simulators (cockpit, 2DOF, 3DOF tripod, and multi-seat), synchronized frame by frame with VR and wide-FOV telemetry displays, supporting fleet driving, aviation, cranes, and heavy equipment training.',
    capabilities: [
      {
        title: 'Electro-Mechanical Reliability',
        desc: 'Clean, energy-efficient servo actuators eliminate hydraulic hoses, leaks, and heavy indoor maintenance.'
      },
      {
        title: 'Motion Cueing & Calibration',
        desc: 'Three selectable impact/vibration profiles and calibrated intensity presets reduce simulation fatigue.'
      },
      {
        title: 'Telemetry Recording & Replay',
        desc: 'Record operator runs and replay full motion + steering inputs for objective debriefing and coaching.'
      },
      {
        title: 'Modular Control Pods',
        desc: 'Rapidly swap force-feedback wheels, aviation yokes, crane joysticks, or adaptive hand controls.'
      }
    ],
    workflow: [
      { step: '01', title: 'Payload & Space Scoping', desc: 'Select Cockpit, 2DOF, 3DOF Tripod, or Multi-Seat configuration based on room footprint and users.' },
      { step: '02', title: 'Custom Controls Integration', desc: 'Mount vehicle wheels, aviation yokes, crane levers, or adaptive hand controls.' },
      { step: '03', title: 'On-Site Commissioning', desc: 'Full delivery, calibration, safety interlock verification, and operator training.' },
      { step: '04', title: 'Diagnostics & Support', desc: 'Built-in error detection with auto-recovery and ongoing preventive service.' }
    ],
    relatedIndustries: ['oil-gas', 'construction', 'education']
  },
  {
    slug: 'training-platform',
    idx: '03',
    shortTitle: 'Digital Learning Platforms',
    shortDesc: 'Web LMS, AI workflows & analytics',
    title: 'Digital Learning Platforms',
    tagline: 'Custom web portals, AI-assisted SOPs, LMS integration, and cohort analytics. No headset required.',
    image: './assets/ekson/services/svc-platform-studio.jpg',
    secondaryImage: './assets/ekson/services/complex-lab.jpg',
    tags: 'Web & Mobile Learning · AI Workflows · Analytics & LMS',
    overview:
      'Connect or consolidate fragmented learning tools, static PDF folders, and manual spreadsheets with custom digital learning platforms engineered for modern teams, connecting browser-based courses, interactive SOP search, AI coaching, optional VR/360° modules, and automated competency rubrics in Arabic and English.',
    capabilities: [
      {
        title: 'Centralized Content Library',
        desc: 'Manage interactive VR modules, 360° training videos, SOP PDFs, and quizzes from one secure hub.'
      },
      {
        title: 'Live Session Monitoring',
        desc: 'Instructors track active VR headsets, guide trainees in real time, and trigger fault scenarios on demand.'
      },
      {
        title: 'Checklist Competency Assessment',
        desc: 'Mark every procedural attempt consistently against instructor-authored accreditation checklists.'
      },
      {
        title: 'Cohort & Readiness Analytics',
        desc: 'Export audit-ready compliance dashboards showing who is cleared for clinical or field deployment.'
      }
    ],
    workflow: [
      { step: '01', title: 'Role & Curriculum Setup', desc: 'Import cohorts, instructor roles, checklists, and required certifications.' },
      { step: '02', title: 'Content & Headset Sync', desc: 'Publish VR modules, 360° videos, and PDFs directly to headsets and browsers.' },
      { step: '03', title: 'Guided Delivery', desc: 'Run self-paced practice or synchronized instructor-led lab sessions.' },
      { step: '04', title: 'Audit & Placement Reports', desc: 'Track completion, reaction latency, and pass rates across every branch.' }
    ],
    relatedIndustries: ['healthcare', 'education', 'oil-gas']
  }
];

export const EXTREME_RISK_SCENARIOS = [
  {
    id: 'hv-tower-vr',
    idx: '01',
    riskLevel: 'Extreme · 400 kV / Altitude',
    title: 'High-Voltage Transmission Tower Maintenance',
    summary:
      'Technicians climb lattice towers and service ceramic insulators and live conductor clamps in VR, rehearsing arc-flash clearance, grounding, and fall-arrest discipline before leaving the ground.',
    skills: ['Live-line isolation', 'Insulator replacement', 'Fall-arrest checks'],
    image: './assets/ekson/services/hero-hv-tower-vr.jpg',
    alt: 'Power-line engineer repairing a high-voltage transmission tower insulator while wearing a VR headset',
    industrySlug: 'oil-gas'
  },
  {
    id: 'underwater-welding',
    idx: '02',
    riskLevel: 'Extreme · Subsea / Pressure',
    title: 'Subsea & Underwater Offshore Welding',
    summary:
      'Commercial divers practice wet-arc welding on corroded offshore jacket pilings in low visibility and strong currents, mastering umbilical safety and emergency ascent with zero subsea risk.',
    skills: ['Low-visibility arc control', 'Umbilical management', 'Decompression & ascent'],
    image: './assets/ekson/services/danger-underwater-welding.jpg',
    alt: 'Subsea commercial diver performing underwater arc welding on an offshore steel pipeline leg',
    industrySlug: 'oil-gas'
  },
  {
    id: 'fire-blocked-exit',
    idx: '03',
    riskLevel: 'Critical · Fire & Smoke',
    title: 'Plant Fire & Blocked-Exit Evacuation',
    summary:
      'When flames and fallen ductwork block the primary exit, trainees practice staying calm under smoke stress: activating alarms, donning SCBA gear, and choosing pressurized alternate escape routes.',
    skills: ['Alternate route decisions', 'SCBA & smoke response', 'Alarm & radio escalation'],
    image: './assets/ekson/services/danger-fire-blocked-exit.jpg',
    alt: 'Industrial technician assessing an alternate escape door while fire and debris block the primary exit',
    industrySlug: 'construction'
  },
  {
    id: 'confined-space',
    idx: '04',
    riskLevel: 'Critical · Toxic Gas',
    title: 'Confined-Space Entry & Gas Containment',
    summary:
      'Rescue and maintenance crews enter cramped chemical vessels inside VR with simulated multi-gas detectors, respirators, and tripod retrieval winches to eliminate missed isolation steps.',
    skills: ['H2S & LEL gas checks', 'Valve manifold isolation', 'Tripod rescue readiness'],
    image: './assets/ekson/services/danger-confined-space.jpg',
    alt: 'Confined-space rescue technician with respirator and multi-gas detector inspecting valves inside a dark steel tank',
    industrySlug: 'oil-gas'
  }
];

export const INDUSTRIES = [
  {
    slug: 'oil-gas',
    shortTitle: 'Oil, Gas & Energy',
    shortDesc: 'Refineries, subsea & substations',
    title: 'Oil, Gas & Energy',
    tagline: 'Zero-hazard rehearsal for high-voltage grids, subsea assets, confined vessels, and desert fleets.',
    heroImage: './assets/ekson/services/danger-underwater-welding.jpg',
    challenge:
      'Unplanned shutdowns, live electrical arc faults, subsea diving hazards, and remote offshore sites make traditional hands-on training expensive and dangerous. EKSON brings exact plant procedures and extreme emergencies into safe, repeatable VR and motion simulation labs.',
    metrics: [
      { value: 'Zero', label: 'Live-equipment exposure' },
      { value: 'Higher', label: 'Knowledge retention' },
      { value: '24/7', label: 'Repeatable offshore drills' }
    ],
    useCases: [
      {
        title: 'High-Voltage Tower & Substation Maintenance',
        tag: 'Custom XR & VR',
        image: './assets/ekson/services/hero-hv-tower-vr.jpg',
        alt: 'Power-line engineer servicing a 400 kV transmission tower insulator while wearing a VR headset',
        problem:
          'A single lapse in grounding, clearance, or tie-off discipline on 400 kV transmission towers can result in fatal arc-flash or fall incidents.',
        challenge:
          'De-energizing live feeders for trainee practice halts regional power delivery and limits hands-on attempts to rare scheduled outages.',
        solution:
          'A 1:1 VR tower and substation twin lets technicians climb, replace ceramic insulators, verify grounding clamps, and practice emergency lockout steps repeatedly before stepping onto energized structures.',
        outcome: 'Standardizes high-voltage switching and tower maintenance readiness across regional grids.'
      },
      {
        title: 'Subsea Welding & Offshore Pipeline Repair',
        tag: 'Custom XR & VR',
        image: './assets/ekson/services/danger-underwater-welding.jpg',
        alt: 'Subsea commercial diver welding an offshore steel pipeline leg underwater',
        problem:
          'Underwater wet-arc welding ranks among the most lethal industrial professions due to electric shock risk, zero-visibility silt, and decompression pressure.',
        challenge:
          'Live subsea training tanks require specialized dive support teams, costly vessels, and long turnaround times between brief practice windows.',
        solution:
          'Immersive subsea VR recreates low-visibility currents, rising plasma-arc bubbles, umbilical management, and emergency ascent triggers so divers build calm precision on dry land.',
        outcome: 'Sharpens hazard recognition and emergency response before offshore mobilization.'
      },
      {
        title: 'Confined-Space Entry & Gas Leak Containment',
        tag: 'Custom XR & VR',
        image: './assets/ekson/services/danger-confined-space.jpg',
        alt: 'Rescue technician with respirator and multi-gas detector inside a dark steel chemical tank',
        problem:
          'Toxic H2S leaks, oxygen-deficient atmospheres, and cramped vessel manifolds turn routine turnaround maintenance into life-threatening emergencies.',
        challenge:
          'Passive classroom checklists rarely replicate the tunnel vision, respirator restriction, and multi-person communication pressure inside real steel tanks.',
        solution:
          'Multi-user VR vessel simulations integrate virtual multi-gas detectors, LOTO valve isolation, and tripod winch retrieval drills with live instructor fault injection.',
        outcome: 'Eliminates missed gas-clearance and isolation steps during high-pressure turnarounds.'
      },
      {
        title: 'Heavy Fleet & Desert Oilfield Driving',
        tag: 'Motion Simulators',
        image: './assets/ekson/industries/oilgas-fleet-sim.jpg',
        alt: 'Operator driving inside an industrial truck motion simulator facing desert oilfield roads',
        problem:
          'Remote oilfield haul roads expose drivers to blowing sand, steep gradients, fatigue, and heavy braking instability around pressurized pipelines.',
        challenge:
          'Putting novice drivers behind real tanker trucks accelerates wear, burns fuel, and exposes active field corridors to preventable vehicle collisions.',
        solution:
          'An electric motion truck-simulator cab pairs physical steering torque, braking weight transfer, and desert oilfield telemetry for repeatable defensive-driving drills.',
        outcome: 'Reduces site vehicle incidents and shortens new-driver onboarding cycles.'
      }
    ],
    recommendedService: 'custom-vr'
  },
  {
    slug: 'healthcare',
    shortTitle: 'Healthcare',
    shortDesc: 'Surgical, clinical & nursing VR',
    title: 'Healthcare',
    tagline: 'Bridge classroom theory and patient-safe clinical readiness through repeatable simulation.',
    heroImage: './assets/ekson/industries/health-surgical-vr.jpg',
    challenge:
      'Limited operating-room hours, patient safety regulations, and inconsistent paper rubrics slow clinical readiness for medical and nursing cohorts. EKSON pairs clean 3D clinical suites with standardized checklist analytics.',
    metrics: [
      { value: '100%', label: 'Patient-safe practice attempts' },
      { value: 'Scored', label: 'Checklist assessments' },
      { value: 'Unified', label: 'Simulation + LMS platform' }
    ],
    useCases: [
      {
        title: 'Surgical & Operating-Room Pre-Training',
        tag: 'Custom XR & VR',
        image: './assets/ekson/industries/health-surgical-vr.jpg',
        alt: 'Surgical resident in VR headset practicing instrument handling over a medical workstation',
        problem:
          'Residents often enter live operating rooms with limited muscle memory for instrument sequencing, sterile-field boundaries, and spatial anatomy.',
        challenge:
          'Live operating rooms are rarely free for repeated novice walkthroughs, and cadaver or high-fidelity physical labs remain expensive and scarce.',
        solution:
          'Standalone VR operating rooms with live attending-physician screen mirroring let residents rehearse surgical prep, tool handoffs, and anatomical orientation without patient risk.',
        outcome: 'Builds procedural confidence and speeds readiness before live surgical rotations.'
      },
      {
        title: 'Nursing Clinical Placement Readiness',
        tag: 'Digital Learning Platforms',
        image: './assets/ekson/industries/health-nursing-sim.jpg',
        alt: 'Nursing instructor reviewing digital checklist tablet beside student and patient simulator bed',
        problem:
          'Large nursing cohorts graduate into hospital shifts with uneven bedside confidence because clinical placement hours vary sharply between wards.',
        challenge:
          'Paper evaluation sheets and scattered spreadsheets make it hard for faculty to prove every student mastered mandatory competency steps.',
        solution:
          'EKSON combines realistic bedside simulation scenarios with a unified Training Management Platform featuring instructor-authored digital checklists and cohort progress views.',
        outcome: 'Gives program directors objective verification of placement readiness before hospital entry.'
      },
      {
        title: 'Emergency Trauma Triage & Team Drills',
        tag: 'Custom XR & VR',
        image: './assets/ekson/industries/health-er-triage.jpg',
        alt: 'Emergency medical team wearing mixed-reality headsets practicing trauma triage in a clinical bay',
        problem:
          'During acute trauma emergencies, communication breakdowns between physicians and nurses can delay interventions.',
        challenge:
          'Coordinating multidisciplinary mock codes across active hospital schedules is logistically difficult and leaves limited time for structured debriefing.',
        solution:
          'Multi-user mixed-reality trauma bays simulate escalating vitals and time-critical handoffs while instructors observe from control windows and replay key decisions.',
        outcome: 'Improves clinical role clarity, triage speed, and team composure under pressure.'
      },
      {
        title: 'Medical Device & Protocol Onboarding',
        tag: 'Digital Learning Platforms',
        image: './assets/ekson/industries/health-device-vr.jpg',
        alt: 'Clinician wearing a VR headset beside an MRI suite while a physician reviews a tablet checklist',
        problem:
          'Rolling out updated imaging or life-support devices across hospital wings leaves staff relying on brief vendor demonstrations that fade quickly.',
        challenge:
          'Taking diagnostic rooms offline for hands-on staff training disrupts patient appointments and slows multi-department adoption.',
        solution:
          'Browser- and headset-accessible interactive modules plus reference SOP PDFs live in one platform, tracking completion and re-certification across every shift.',
        outcome: 'Cuts room downtime and ensures uniform device competence across hospital teams.'
      }
    ],
    recommendedService: 'training-platform'
  },
  {
    slug: 'construction',
    shortTitle: 'Construction & Infrastructure',
    shortDesc: 'Heights, blocked exits & cranes',
    title: 'Construction & Infrastructure',
    tagline: 'Prepare site crews for blocked-exit fires, working at height, and heavy lifts before mobilization.',
    heroImage: './assets/ekson/industries/const-height-vr.jpg',
    challenge:
      'Active jobsites evolve daily and expose workers to fall, rigging, and fire hazards. Pulling cranes out of operation or halting live floors for drills delays project schedules and drives up cost.',
    metrics: [
      { value: 'Zero', label: 'Downtime on site machinery' },
      { value: '1:1', label: 'BIM-to-VR jobsite models' },
      { value: 'Multi-Site', label: 'Unified HSE audit trails' }
    ],
    useCases: [
      {
        title: 'Plant Fire & Blocked-Exit Evacuation',
        tag: 'Custom XR & VR',
        image: './assets/ekson/services/danger-fire-blocked-exit.jpg',
        alt: 'Industrial technician checking an alternate escape door while fire and debris block the primary exit',
        problem:
          'During structural fires, panic spikes when smoke fills corridors and the memorized primary exit is suddenly blocked by flames or fallen ductwork.',
        challenge:
          'Scheduled daylight fire drills rarely test genuine route re-evaluation, SCBA breathing discipline, or pressurized side-door decision-making.',
        solution:
          'High-realism VR emergency corridors simulate blocked exits, smoke visibility loss, wall intercom alerts, and extinguisher selection inside your actual building layout.',
        outcome: 'Reduces hesitation and strengthens calm, protocol-driven evacuation decisions.'
      },
      {
        title: 'Working at Height & Harness Compliance',
        tag: 'Custom XR & VR',
        image: './assets/ekson/industries/const-height-vr.jpg',
        alt: 'Construction worker wearing a fall-arrest harness and VR headset on an indoor steel safety platform with supervisor',
        problem:
          'Falls from scaffolding and steel decks remain the leading cause of severe injuries and fatalities across infrastructure and commercial builds.',
        challenge:
          'Classroom slide briefings fail to trigger authentic height perception or catch habitual shortcuts like improper lanyard anchoring.',
        solution:
          'VR scaffolding and high-rise steel scenarios paired with supervised physical harness checks train crews to inspect tie-off points and lock carabiners correctly under instructor tracking.',
        outcome: 'Reinforces instinct-level fall-protection compliance from day one on site.'
      },
      {
        title: 'Heavy Crane & Equipment Operation',
        tag: 'Motion Simulators',
        image: './assets/ekson/industries/const-crane-sim.jpg',
        alt: 'Tower-crane operator inside an industrial dual-joystick simulator cabin facing panoramic high-rise displays',
        problem:
          'Poor load damping, wind sway misjudgment, and blind-lift errors risk catastrophic drops over active crews and surrounding structures.',
        challenge:
          'Training novices on live tower cranes consumes expensive site hours and puts operators, riggers, and neighboring property directly in harm’s way.',
        solution:
          'A dedicated panoramic crane simulator cabin pairs dual precision joysticks and live load telemetry with motion feedback matching real cab vibration and swing.',
        outcome: 'Develops precise motor control safely before trainees climb into live cabs.'
      },
      {
        title: 'Pre-Construction BIM Hazard Walkthroughs',
        tag: 'Custom XR & VR',
        image: './assets/ekson/services/complex-lab.jpg',
        alt: 'Safety supervisors monitoring multi-user VR jobsite hazard simulations from a control desk',
        problem:
          'Spatial clashes, cramped maintenance shafts, and unsafe egress routes often go unnoticed in flat 2D blueprints until concrete is already poured.',
        challenge:
          'Reworking site layouts or safety barriers mid-construction triggers costly delays, change orders, and crew friction.',
        solution:
          'Teams walk CAD/BIM models at true 1:1 scale inside multi-user VR labs to flag fall hazards, crane clearances, and evacuation choke points pre-build.',
        outcome: 'Eliminates avoidable rework and resolves critical HSE risks at the design stage.'
      }
    ],
    recommendedService: 'motion-simulators'
  },
  {
    slug: 'education',
    shortTitle: 'Education & Technical Training',
    shortDesc: 'Universities, colleges & STEM labs',
    title: 'Education & Technical Training',
    tagline: 'Equip universities and vocational institutes with hands-on VR labs, motion trainers, and live dashboards.',
    heroImage: './assets/ekson/industries/edu-stem-vr.jpg',
    challenge:
      'Schools and technical colleges struggle to scale hands-on laboratory equipment across expanding student cohorts. EKSON delivers reusable virtual workstations, compact motion trainers, and unified classroom analytics.',
    metrics: [
      { value: '50+', label: 'Interactive lab modules' },
      { value: 'VR + Web', label: 'Headset & browser access' },
      { value: '100%', label: 'Reusable virtual kits' }
    ],
    useCases: [
      {
        title: 'Scalable Vocational & STEM VR Labs',
        tag: 'Custom XR & VR',
        image: './assets/ekson/industries/edu-stem-vr.jpg',
        alt: 'University engineering students wearing VR headsets collaborating with a professor in a sunlit innovation lab',
        problem:
          'Hands-on engineering, electrical, and industrial labs quickly bottleneck when dozens of students share only a handful of physical workbenches.',
        challenge:
          'Duplicating physical machinery, consumables, and safety supervision across multiple campuses exceeds typical academic budgets.',
        solution:
          'Interactive VR and WebXR lab environments allow every learner to inspect CAD assemblies, test procedures, and repeat experiments infinitely with zero consumable waste.',
        outcome: 'Expands practical lab throughput without adding equipment or floor space.'
      },
      {
        title: 'Compact Driving & Applied Physics Trainers',
        tag: 'Motion Simulators',
        image: './assets/ekson/simulators/ekson-2dof-platform.jpg',
        alt: 'Compact 2DOF electric pitch and roll motion simulator inside a sunlit classroom lab',
        problem:
          'Students learning road safety, vehicle dynamics, or mechatronic control systems struggle to connect abstract equations to real physical forces.',
        challenge:
          'Traditional full-size simulators need dedicated halls, a heavy power supply, and ongoing hydraulic maintenance, which makes them unsuitable for classrooms.',
        solution:
          'Compact single-phase electric 2DOF simulators fit standard classroom bays, delivering safe pitch-and-roll feedback synchronized directly to VR or desk monitors.',
        outcome: 'Turns theoretical coursework into tangible, memorable physical experimentation.'
      },
      {
        title: 'Virtual Robotics & Mechatronics Labs',
        tag: 'Custom XR & VR',
        image: './assets/ekson/industries/edu-robotics-vr.jpg',
        alt: 'Technical engineering student wearing a mixed-reality headset inspecting an articulated industrial robotic arm',
        problem:
          'Students entering automated manufacturing rarely get enough safe, one-on-one practice calibrating industrial robotic arms before graduation.',
        challenge:
          'Multi-axis industrial robots carry high purchase costs, maintenance overhead, and strict collision safety rules in shared student labs.',
        solution:
          'Mixed-reality robotics workstations overlay step-by-step diagnostics, kinematics, and wiring guides directly onto virtual and bench-top arms for repeatable hands-on drills.',
        outcome: 'Prepares technical graduates to program, inspect, and maintain real automation cells.'
      },
      {
        title: 'Live Educator & Cohort Analytics',
        tag: 'Digital Learning Platforms',
        image: './assets/ekson/services/svc-platform-studio.jpg',
        alt: 'Educator monitoring VR headset sessions and cohort competency scores on a unified dashboard',
        problem:
          'When classes split into standalone VR headsets, instructors lose visibility into who is stuck, repeating mistakes, or skipping required steps.',
        challenge:
          'Manually checking every student session or exporting separate spreadsheet logs consumes valuable teaching hours each week.',
        solution:
          'A unified browser-based Training Management Platform mirrors active headsets, manages PDFs and quizzes, and logs mastery progress across entire terms.',
        outcome: 'Gives faculty instant oversight and clean audit-ready academic reporting.'
      }
    ],
    recommendedService: 'training-platform'
  }
];
