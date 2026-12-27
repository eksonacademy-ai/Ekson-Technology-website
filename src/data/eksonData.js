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
    slug: 'careerx',
    name: 'CareerX',
    shortDesc: 'AI Career & CTE VR Platform',
    category: 'Career & Technical Education (CTE)',
    tagline: 'Explore careers. Build real-world skills.',
    logo: './assets/ekson/brands/careerx-logo.png',
    image: './assets/ekson/brands/careerx-showcase.jpg',
    shortParagraph:
      'CareerX is EKSON’s AI-powered career development and technical education platform that brings immersive VR/WebXR career exploration, hands-on simulation across 50+ modules and 17 career clusters, and 24/7 personalized AI career coaching into one unified environment for schools, universities, and educators.',
    highlights: [
      '50+ interactive CTE simulation modules spanning 17 industry career clusters',
      '24/7 AI career coach informed by psychometric and skill-readiness data',
      'Live educator monitoring on VR headsets or zero-install WebXR browsers',
      'Aligned with SOC 2 Type II, GDPR, ISO 10667, FERPA, and COPPA'
    ],
    websiteUrl: 'https://uni.careerx.me',
    websiteLabel: 'Visit CareerX Website'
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
      'Powered by EKSON Technology, Xabilitys creates accessible VR, AI communication, and adaptive hardware solutions for People of Determination—combining real-time two-way AI Sign Avatars and wheelchair-accessible 2DOF/3DOF motion simulators to remove physical and communication barriers.',
    highlights: [
      'Two-way AI Sign Avatar translating sign language, speech, and text in real time',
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
      'EKSON Spaces transforms architectural blueprints for apartments, villas, penthouses, offices, and showrooms into photorealistic 3D environments—allowing prospective buyers and overseas investors to walk through fully furnished interiors at true 1:1 scale in VR headsets or directly in any browser via WebXR.',
    highlights: [
      'Photorealistic 3D/VR recreation of residential and commercial properties',
      'Browser-based WebXR 360° walkthroughs with zero downloads or headsets needed',
      'Meta Quest VR headset support for true-scale architectural immersion',
      'Multi-device compatibility across desktop, mobile, and showroom kiosks'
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
      'GuideSift is EKSON’s smart procedural guidance and knowledge-filtering solution designed to help technicians, students, and enterprise teams sift through dense SOPs, manuals, and compliance checklists—delivering clear, step-by-step interactive guidance right at the point of execution.',
    highlights: [
      'Transforms lengthy technical manuals and SOPs into step-by-step guided workflows',
      'AI-assisted semantic search and contextual decision trees for field operators',
      'Seamless integration with EKSON VR procedures and Training Management Platforms',
      'Cuts onboarding time and reduces procedural errors on complex equipment'
    ],
    websiteUrl: '/contact?subject=GuideSift%20Customized%20Solution',
    websiteLabel: 'Launch GuideSift Inquiry'
  },
  {
    slug: 'workskillplus',
    name: 'WorkSkillPlus',
    shortDesc: 'Workforce Skilling & HR Suite',
    category: 'Workforce Skilling & HR Competency Platform',
    tagline: 'Smart workforce skilling, competency tracking, and HR automation.',
    logo: './assets/ekson/brands/workskillplus-logo.png',
    logoWordmark: 'WorkSkill+',
    image: './assets/ekson/brands/workskillplus-showcase.jpg',
    shortParagraph:
      'WorkSkillPlus is a smart workforce skilling and management platform built to streamline HR operations, map employee competencies against operational roles, and upskill teams through data-driven, personalized learning paths.',
    highlights: [
      'Role-based competency matrices and automated skill-gap diagnostics',
      'Personalized upskilling roadmaps linked to measurable KPIs',
      'Unified HR workflow automation and training compliance tracking',
      'Enterprise analytics dashboards for managers and L&D teams'
    ],
    websiteUrl: 'https://workskillplus.com/',
    websiteLabel: 'Visit WorkSkillPlus Website'
  },
  {
    slug: 'kubix',
    name: 'Kubix',
    shortDesc: 'Interactive Event & Venue Tech',
    category: 'Immersive Event & Venue Technology',
    tagline: 'Make your exhibition booth and venue impossible to ignore.',
    logo: './assets/ekson/brands/kubix-logo.webp',
    logoWordmark: 'Kubix',
    image: './assets/ekson/brands/kubix-showcase.jpg',
    shortParagraph:
      'Kubix is EKSON Technology’s dedicated event-technology suite that turns exhibition booths, museums, and public venues into interactive brand activations—combining ActiveFloor projection zones, multi-user VR gaming, AI Voice Concierge kiosks, Indoor AR Navigation, and 360° Venue Tours.',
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
    id: 'maverick',
    tabLabel: 'The Maverick Rig',
    title: 'The Maverick — Driving & Aviation Motion Simulator',
    subtitle: 'Professional Force-Feedback Cockpit • 2DOF / 3DOF Electric Motion',
    description:
      'Engineered for high-precision driving, aviation, and heavy equipment operator training. Built around a rigid steel chassis, Sparco racing bucket seat, force-feedback steering and pedal assembly, and linear electric actuator motion base synchronized frame-by-frame with wide-FOV telemetry displays.',
    studioImage: './assets/ekson/simulators/maverick-studio.jpg',
    referenceImage: './assets/ekson/simulators/rig-hero.jpg',
    referenceNote: 'Generated from EKSON "The Maverick" real hardware rig reference',
    specs: [
      { label: 'Degrees of Freedom', value: '2DOF / 3DOF Modular' },
      { label: 'Motion Axes', value: 'Pitch, Roll & Heave' },
      { label: 'Drive Technology', value: 'Electric Linear Actuators' },
      { label: 'Applications', value: 'Driving, Aviation, Heavy Ops' }
    ],
    bullets: [
      'Plug-and-play cockpit with Sparco ergonomic seat and four-point harness',
      'Three selectable impact and vibration modes with motion recording & replay',
      'Error detection, diagnostics with auto-recovery, and optimized power draw'
    ]
  },
  {
    id: '2dof',
    tabLabel: '2DOF Adaptive Platform',
    title: '2DOF Adaptive Motion Simulator',
    subtitle: 'Compact Roll-On Platform • Pitch & Roll Motion Feedback',
    description:
      'Pairs immersive VR with responsive two-axis pitch and roll motion on an open extruded aluminum frame. Designed with a lowered perforated steel ramp and adjustable front steering column so riders can board directly and safely without transfers.',
    studioImage: './assets/ekson/simulators/2dof-studio.jpg',
    referenceImage: './assets/ekson/simulators/2dof-a.jpg',
    whiteBackdrop: true,
    referenceNote: 'Generated from EKSON 2DOF wheelchair-accessible simulator hardware photo',
    specs: [
      { label: 'Degrees of Freedom', value: 'Two (2DOF)' },
      { label: 'Motion Axes', value: 'Pitch & Roll' },
      { label: 'Capacity', value: '1 Rider (Seated / Wheelchair)' },
      { label: 'Boarding', value: 'Perforated Roll-On Ramp' }
    ],
    bullets: [
      'Dual vertical linear actuator columns drive crisp pitch and lateral roll cues',
      'Compact aluminum T-slot frame fits training labs, clinics, and exhibition booths',
      'Hand throttle, brake, and steering column with zero foot-pedal dependency'
    ]
  },
  {
    id: '3dof',
    tabLabel: '3DOF Hex-Base Platform',
    title: '3DOF Hex-Base Motion Simulator',
    subtitle: 'Full Vertical Heave • Pitch, Roll & Heave Telemetry Sync',
    description:
      'Adds high-velocity vertical heave to pitch and roll on a wide-stance three-leg radial steel base. Climbs, drops, kerb strikes, and terrain bumps land as real physical acceleration while side safety rails and locking clamps secure every session.',
    studioImage: './assets/ekson/simulators/3dof-studio.jpg',
    referenceImage: './assets/ekson/simulators/3dof-b.jpg',
    whiteBackdrop: true,
    referenceNote: 'Generated from EKSON 3DOF hexagonal-base simulator hardware photo',
    specs: [
      { label: 'Degrees of Freedom', value: 'Three (3DOF)' },
      { label: 'Motion Axes', value: 'Pitch, Roll & Heave' },
      { label: 'Capacity', value: '1 Rider + Safety Rails' },
      { label: 'Base Geometry', value: 'Three-Leg Radial Steel Base' }
    ],
    bullets: [
      'Three angled linear actuators deliver synchronized heave, pitch, and roll',
      'Motion-sickness-calibrated tuning with Low / Medium / High intensity presets',
      'Integrated ambient LED base accents engineered for continuous commercial duty'
    ]
  },
  {
    id: 'multiseater',
    tabLabel: 'Multi-Seater 3DOF',
    title: 'Multi-Seater 3DOF Group Motion Platform',
    subtitle: 'Three Wheelchair / Seat Bays • Shared Overhead Gantry Display',
    description:
      'Brings synchronized 3DOF motion simulation to a full group simultaneously. Three step-free bays ride a unified platform beneath an EKSON arched gantry and shared wide screen, ideal for classrooms, families, public venues, and team activations.',
    studioImage: './assets/ekson/simulators/multiseater-studio.jpg',
    referenceImage: './assets/ekson/simulators/multi-seater.jpg',
    whiteBackdrop: true,
    referenceNote: 'Generated from EKSON Multi-Seater 3-bay simulator hardware photo',
    specs: [
      { label: 'Degrees of Freedom', value: 'Three (3DOF)' },
      { label: 'Motion Axes', value: 'Pitch, Roll & Heave' },
      { label: 'Capacity', value: '3 Riders Simultaneously' },
      { label: 'Boarding', value: 'Step-Free Deck + Handrail' }
    ],
    bullets: [
      'Three individual restraint and wheel-lock bays on one synchronized deck',
      'Overhead display mirrors the VR ride for spectators and instructors',
      'Supports guided adventures (roller coaster, diving, space) and racing sims'
    ]
  }
];

export const EVENTS = [
  {
    id: 'heliopolis-sporting-club',
    title: 'Heliopolis Sporting Club',
    category: 'Interactive Community Experience',
    summary:
      'Created engaging entertainment and simulation experiences for families and club members through live interactive VR and motion simulator activations.',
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
    summary:
      'Showcased next-generation educational technology and STEM simulation solutions that enhanced student engagement through interactive VR and motion experiences.',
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
    summary:
      'Presented immersive XR technologies, engineering simulations, and interactive platforms that inspired students, faculty, and academic researchers.',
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
    summary:
      'Visitors explored architectural developments through immersive 360° VR tours and interactive 3D simulations powered by EKSON Spaces.',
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
    summary:
      'Delivered high-throughput VR gaming and motion simulation attractions that engaged thousands of visitors at Egypt’s flagship gaming festival.',
    details:
      'At Insomnia Egypt, EKSON Technology showcased high-durability motion simulator rigs and interactive VR gaming attractions built for continuous multi-day festival operation, high throughput, and realistic telemetry motion feedback.',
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
      'EKSON Technology welcomed Hanaa Helmy and Rania Hafez to explore how VR simulation, smart equipment operation, and digital learning accelerate sustainable agriculture.',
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
          'Immersive technologies—including Virtual Reality (VR), motion simulation, and interactive learning environments—provide safe and realistic scenarios where operators can master complex machinery and field procedures before stepping onto active agricultural sites.',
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
          'By integrating immersive simulation into surgical and medical programs, institutions accelerate clinical skill development, standardize assessment quality, and elevate patient safety.'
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
    title: 'EKSON Technology Welcomes a 19-Member Medical Delegation to Explore Collaboration in Medical Training',
    excerpt:
      'A distinguished delegation of 19 healthcare professionals visited EKSON headquarters to evaluate VR clinical simulation and competency-tracked medical training.',
    image: './assets/ekson/blog/medical-delegation.jpg',
    tags: ['Medical Delegation', 'Clinical Training', 'Healthcare'],
    sections: [
      {
        heading: 'Collaborative Innovation in Healthcare Education',
        paragraphs: [
          'As part of our commitment to advancing medical training, EKSON Technology hosted a distinguished medical delegation of 19 healthcare professionals at our headquarters in Mokattam, Cairo.',
          'Our engineering and instructional design teams demonstrated EKSON’s latest medical simulation platforms, VR procedural trainers, and structured clinical assessment workflows.'
        ]
      },
      {
        heading: 'Bridging Theory and Clinical Readiness',
        paragraphs: [
          'Discussions focused on overcoming real bottlenecks in clinical placements—giving trainees repeatable, risk-free hands-on practice while providing educators with consistent checklist tracking and cohort analytics.',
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
    title: 'Why Immersive VR Safety Training Sticks: Retention, Zero-Risk Practice & Enterprise ROI',
    excerpt:
      'How custom VR simulations cut training downtime, eliminate live-equipment hazards, and boost procedural retention across oil & gas, construction, and manufacturing.',
    image: './assets/ekson/services/highrisk-vr.jpg',
    tags: ['VR Safety Training', 'Enterprise ROI', 'High-Risk Jobs'],
    sections: [
      {
        heading: 'The Limits of Slide-Based Safety Compliance',
        paragraphs: [
          'Traditional classroom briefings and static PDFs rarely prepare operators for high-stress, high-risk emergencies—such as electrical switchgear faults, confined-space rescues, or offshore valve failures. Under pressure, muscle memory and spatial familiarity determine outcomes.',
          'Custom VR training recreates hazardous industrial environments at 1:1 scale, allowing technicians to rehearse emergency lock-out/tag-out, fire suppression, and heavy machinery inspection with zero physical risk or equipment downtime.'
        ]
      },
      {
        heading: 'Measurable Outcomes with Checklist & Telemetry Analytics',
        paragraphs: [
          'When paired with EKSON’s Training Management Platform, every VR session captures reaction latency, procedural sequence accuracy, hazard recognition rates, and pass/fail checklist scores—giving HSE and L&D leaders verifiable audit trails across every facility.'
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
    image: './assets/ekson/simulators/maverick-studio.jpg',
    tags: ['2DOF vs 3DOF', 'Motion Simulator', 'Heavy Equipment'],
    sections: [
      {
        heading: 'Understanding Motion Degrees of Freedom (DOF)',
        paragraphs: [
          'A 2DOF motion simulator delivers pitch (braking/acceleration weight transfer) and roll (cornering tilt) on a compact footprint—ideal for entry-level driver training, rehabilitation clinics, and space-constrained venues.',
          'A 3DOF motion platform adds vertical heave along the Z-axis, letting operators physically feel suspension impacts, road rumble, aircraft turbulence, and heavy-equipment bucket or crane drops synchronized directly to simulator telemetry.'
        ]
      },
      {
        heading: 'Electro-Mechanical Reliability & Inclusive Access',
        paragraphs: [
          'EKSON’s all-electric linear actuator platforms eliminate hydraulic leaks and heavy maintenance while supporting plug-and-play simulation compatibility, motion recording/replay, and step-free wheelchair-accessible decks.'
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
    title: 'Solving Long & Complex Enterprise Training with a Unified VR Training Management Platform',
    excerpt:
      'Why enterprises replace fragmented LMS tools and months-long shadowing with one Training Management Platform built for VR headsets, PDFs, and cohort analytics.',
    image: './assets/ekson/services/complex-lab.jpg',
    tags: ['Training Management Platform', 'VR LMS', 'Complex Training'],
    sections: [
      {
        heading: 'Eliminating Multi-Month Onboarding & Multi-Tool Fragmentation',
        paragraphs: [
          'Complex industrial and clinical programs often stretch across months because trainees must wait for physical equipment availability, live instructors, and separate assessment spreadsheets.',
          'EKSON’s Training Management Platform unifies 360° VR video libraries, interactive 3D modules, reference PDFs, trainer-led live sessions, and trainee competency dashboards inside one browser-accessible system.'
        ]
      },
      {
        heading: 'From Practice Attempts to Placement Readiness',
        paragraphs: [
          'Instructors gain live visibility into active cohorts, automated rubric marking, and longitudinal progress reports—turning lengthy training cycles into repeatable, accredited enterprise readiness.'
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
          'Across the Middle East, millions of people with mobility and sensory disabilities are routinely excluded from motorsport, adventure tourism, and hands-on career training. Powered by EKSON, Xabilitys builds wheelchair-accessible motion platforms with roll-on ramps, chest/lap stabilization, and hand-only telemetry controls.',
          'Users remain safely in their own wheelchair while experiencing realistic 2DOF or 3DOF motion across driving, off-road exploration, and heritage VR tours.'
        ]
      },
      {
        heading: 'Two-Way AI Sign Language Translation',
        paragraphs: [
          'EKSON’s in-house AI Sign Avatar bridges spoken/written language and sign language in real time via camera vision and expressive 3D avatar rendering—empowering inclusive service centers, campuses, and public venues.'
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
    tagline: 'Recreate complex real-world operations in zero-risk immersive 3D.',
    image: './assets/ekson/services/highrisk-vr.jpg',
    secondaryImage: './assets/ekson/services/complex-lab.jpg',
    tags: 'Safety Training · Technical Skills · Custom Scenarios',
    overview:
      'EKSON Technology builds bespoke Virtual Reality (VR), Augmented Reality (AR), and Mixed Reality (MR) training simulations tailored to your facility, exact equipment models, and standard operating procedures. Trainees practice high-risk workflows safely, repeatedly, and measurably before touching live machinery.',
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
        desc: 'Deployed on standalone VR headsets (Meta Quest / PICO), PC-VR labs, and zero-install browser WebXR.'
      }
    ],
    workflow: [
      { step: '01', title: 'Discovery & SOP Mapping', desc: 'Capture procedures, hazard points, and scoring rubrics with your SMEs.' },
      { step: '02', title: '3D Environment & Interaction', desc: 'Build photorealistic assets, equipment physics, and spatial audio cues.' },
      { step: '03', title: 'Validation & Calibration', desc: 'Field-test with instructors for ergonomics, comfort, and compliance accuracy.' },
      { step: '04', title: 'Deployment & Analytics', desc: 'Ship to headsets/WebXR with integrated Training Platform tracking.' }
    ],
    relatedIndustries: ['oil-gas', 'healthcare', 'construction']
  },
  {
    slug: 'motion-simulators',
    idx: '02',
    shortTitle: 'Motion Simulators',
    shortDesc: '2DOF, 3DOF & Multi-Seater rigs',
    title: 'Motion Simulators',
    tagline: 'Precision electric motion platforms engineered for continuous professional use.',
    image: './assets/ekson/simulators/maverick-studio.jpg',
    secondaryImage: './assets/ekson/simulators/3dof-studio.jpg',
    tags: 'Physical Controls · Motion Feedback · Telemetry Sync',
    overview:
      'EKSON designs and delivers high-durability 2DOF, 3DOF, and Multi-Seater electro-mechanical motion simulators synchronized frame-by-frame with VR and wide-FOV telemetry displays—supporting driving, aviation, heavy equipment operation, and wheelchair-accessible inclusive experiences.',
    capabilities: [
      {
        title: 'Electro-Mechanical Reliability',
        desc: 'Clean, energy-efficient linear actuators eliminate hydraulic hoses, leaks, and heavy indoor maintenance.'
      },
      {
        title: 'Motion Cueing & Calibration',
        desc: 'Three selectable impact/vibration profiles and nausea-calibrated intensity presets for every trainee.'
      },
      {
        title: 'Telemetry Recording & Replay',
        desc: 'Record operator runs and replay full motion + steering inputs for objective debriefing and coaching.'
      },
      {
        title: 'Accessible Roll-On Architecture',
        desc: 'Wheelchair-friendly ramps, chest/lap harnesses, and hand-only controls built directly into adaptive models.'
      }
    ],
    workflow: [
      { step: '01', title: 'Payload & Space Scoping', desc: 'Select 2DOF, 3DOF, or Multi-Seater configuration based on room footprint and users.' },
      { step: '02', title: 'Custom Controls Integration', desc: 'Mount vehicle wheels, aviation yokes, crane levers, or adaptive hand controls.' },
      { step: '03', title: 'On-Site Commissioning', desc: 'Full delivery, calibration, safety interlock verification, and operator training.' },
      { step: '04', title: 'Diagnostics & Support', desc: 'Built-in error detection with auto-recovery and ongoing preventive service.' }
    ],
    relatedIndustries: ['oil-gas', 'construction', 'accessibility']
  },
  {
    slug: 'training-platform',
    idx: '03',
    shortTitle: 'Training Platform',
    shortDesc: 'Unified VR LMS & analytics hub',
    title: 'Training Management Platform',
    tagline: 'One unified environment for VR content, trainers, trainees, and cohort analytics.',
    image: './assets/ekson/services/svc-platform-studio.jpg',
    secondaryImage: './assets/ekson/services/complex-lab.jpg',
    tags: 'Content Library · Training Delivery · Analytics',
    overview:
      'Replace fragmented LMS tools, PDF folders, and manual grading spreadsheets with a single Training Management Platform built specifically for immersive simulation programs—connecting 360° VR video libraries, reference PDFs, live classroom sessions, and automated competency rubrics.',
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

export const INDUSTRIES = [
  {
    slug: 'oil-gas',
    shortTitle: 'Oil, Gas & Energy',
    shortDesc: 'Refineries, pipelines & substations',
    title: 'Oil, Gas & Energy',
    tagline: 'Zero-hazard emergency rehearsal for high-pressure industrial assets and power grids.',
    heroImage: './assets/ekson/services/highrisk-vr.jpg',
    gallery: [
      { src: './assets/ekson/services/highrisk-vr.jpg', caption: 'Offshore pipeline emergency VR training' },
      { src: './assets/ekson/services/complex-lab.jpg', caption: 'Instructor-monitored cohort assessment' },
      { src: './assets/ekson/simulators/maverick-studio.jpg', caption: 'Heavy vehicle & equipment motion rig' }
    ],
    challenge:
      'Unplanned shutdowns, live electrical arc faults, and remote offshore sites make traditional hands-on training expensive and dangerous. EKSON brings exact plant procedures and high-stakes emergencies into safe, repeatable VR and motion simulation labs.',
    metrics: [
      { value: 'Zero', label: 'Live-equipment risk during drills' },
      { value: '90%', label: 'Knowledge retention benchmark' },
      { value: '24/7', label: 'Repeatable offshore rehearsal' }
    ],
    useCases: [
      {
        title: 'Lock-Out / Tag-Out (LOTO) Isolation',
        scenario: 'Technicians isolate multi-valve refinery lines and verify zero energy inside a 1:1 VR plant twin before receiving field permits.',
        outcome: 'Eliminates missed isolation steps during turnaround maintenance.',
        solution: 'Custom XR & VR'
      },
      {
        title: 'Offshore Gas Leak & Evacuation',
        scenario: 'Multi-user crews respond to simulated H2S alarms, seal emergency manifolds, and execute muster-point evacuations under time pressure.',
        outcome: 'Builds calm decision-making and cross-team radio coordination.',
        solution: 'Custom XR & VR'
      },
      {
        title: 'High-Voltage Substation Switching',
        scenario: 'Electrical engineers rehearse breaker racking, PPE checks, and arc-flash exclusion zones without risking energized feeders.',
        outcome: 'Standardizes switching certification across regional power sites.',
        solution: 'Training Platform'
      },
      {
        title: 'Heavy Fleet & Service Truck Driving',
        scenario: 'Field drivers experience desert gradients, low visibility, and braking weight transfer on electric 2DOF/3DOF motion platforms.',
        outcome: 'Reduces site vehicle incidents and onboarding wait times.',
        solution: 'Motion Simulators'
      }
    ],
    recommendedService: 'custom-vr'
  },
  {
    slug: 'healthcare',
    shortTitle: 'Healthcare & Medical',
    shortDesc: 'Surgical, clinical & nursing VR',
    title: 'Healthcare & Medical',
    tagline: 'Bridge classroom theory and patient-safe clinical readiness through repeatable VR simulation.',
    heroImage: './assets/ekson/blog/medical-delegation.jpg',
    gallery: [
      { src: './assets/ekson/blog/medical-delegation.jpg', caption: 'Medical delegation exploring EKSON VR labs' },
      { src: './assets/ekson/blog/hagras.jpg', caption: 'Surgical simulation collaboration (Kasr Al Ainy)' },
      { src: './assets/ekson/services/svc-platform-studio.jpg', caption: 'Checklist-based clinical readiness platform' }
    ],
    challenge:
      'Limited operating-room hours, patient safety regulations, and inconsistent paper rubrics bottleneck clinical placements for medical and nursing students. EKSON combines interactive 3D clinical suites with standardized checklist analytics.',
    metrics: [
      { value: '100%', label: 'Patient-safe practice attempts' },
      { value: '1:1', label: 'Checklist-scored competency tracking' },
      { value: '4-in-1', label: 'Unified simulation + LMS stack' }
    ],
    useCases: [
      {
        title: 'Cardiothoracic & Surgical Pre-Training',
        scenario: 'Residents rehearse instrument sequencing, sterile-field discipline, and anatomical orientation in immersive 3D operating rooms.',
        outcome: 'Accelerates procedural confidence before live surgical observation.',
        solution: 'Custom XR & VR'
      },
      {
        title: 'Nursing Clinical Placement Readiness',
        scenario: 'Students practice bedside care tasks repeatedly against instructor-authored checklists with automated cohort tracking.',
        outcome: 'Program staff verify exact placement readiness before hospital rotation.',
        solution: 'Training Platform'
      },
      {
        title: 'Emergency Triage & Team Communication',
        scenario: 'Multidisciplinary doctors and nurses manage escalating vital signs and equipment handoffs during time-critical VR codes.',
        outcome: 'Improves clinical judgment and role clarity under stress.',
        solution: 'Custom XR & VR'
      },
      {
        title: 'Medical Device Onboarding',
        scenario: 'Hospital teams train on newly installed imaging or life-support devices virtually without taking clinical rooms offline.',
        outcome: 'Cuts equipment downtime and accelerates vendor rollouts.',
        solution: 'Training Platform'
      }
    ],
    recommendedService: 'training-platform'
  },
  {
    slug: 'construction',
    shortTitle: 'Construction & Safety',
    shortDesc: 'Heights, cranes & site firefighting',
    title: 'Construction & Infrastructure',
    tagline: 'Train site crews on working at height, crane operations, and fire response before mobilization.',
    heroImage: './assets/ekson/services/complex-lab.jpg',
    gallery: [
      { src: './assets/ekson/services/complex-lab.jpg', caption: 'Multi-crew site safety VR lab' },
      { src: './assets/ekson/services/highrisk-vr.jpg', caption: 'Hazard inspection & PPE protocols' },
      { src: './assets/ekson/events/cairo-1.jpg', caption: 'Engineering community demonstration' }
    ],
    challenge:
      'Active construction sites shift daily and expose workers to fall, rigging, and fire hazards. Pulling heavy cranes or equipment out of service for training stalls schedules and spikes project costs.',
    metrics: [
      { value: '0', label: 'Downtime on live site machinery' },
      { value: '1:1', label: 'BIM-to-VR jobsite walkthroughs' },
      { value: 'Multi-Site', label: 'Unified HSE audit trails' }
    ],
    useCases: [
      {
        title: 'Working at Height & Harness Safety',
        scenario: 'Technicians inspect lanyards, tie-off points, and scaffolding locks on virtual high-rise steel structures.',
        outcome: 'Reinforces habit-level fall-protection compliance on day one.',
        solution: 'Custom XR & VR'
      },
      {
        title: 'Heavy Crane & Equipment Operation',
        scenario: 'Operators practice load stability, wind sway, and blind-lift hand signals on feedback-driven motion simulator rigs.',
        outcome: 'Builds fine motor control without risking loads or personnel.',
        solution: 'Motion Simulators'
      },
      {
        title: 'Fire Suppression & Site Evacuation',
        scenario: 'Crews identify fire classes, select the right extinguisher, and clear smoke-filled zones inside a virtual construction floor.',
        outcome: 'Cuts response latency during real emergencies.',
        solution: 'Custom XR & VR'
      },
      {
        title: 'Pre-Construction BIM Hazard Walks',
        scenario: 'Safety officers and site managers walk planned floors in 3D before a single brick is laid to spot choke points.',
        outcome: 'Prevents costly rework and resolves hazards at design stage.',
        solution: 'Custom XR & VR'
      }
    ],
    recommendedService: 'motion-simulators'
  },
  {
    slug: 'education',
    shortTitle: 'Education & CTE',
    shortDesc: 'CareerX, universities & STEM labs',
    title: 'Education & Career Technical (CTE)',
    tagline: 'Prepare students for modern careers with VR exploration, AI coaching, and live educator tools.',
    heroImage: './assets/ekson/brands/careerx-showcase.jpg',
    gallery: [
      { src: './assets/ekson/brands/careerx-showcase.jpg', caption: 'CareerX VR & AI career innovation lab' },
      { src: './assets/ekson/events/malvern-1.jpg', caption: 'Malvern College Egypt EdTech showcase' },
      { src: './assets/ekson/events/cairo-2.jpg', caption: 'Cairo University student activations' }
    ],
    challenge:
      'Schools and technical colleges struggle to give every student hands-on access to labs across dozens of career tracks. EKSON and CareerX unite 50+ interactive VR/WebXR modules with personalized AI coaching and live classroom monitoring.',
    metrics: [
      { value: '50+', label: 'Interactive CTE VR modules' },
      { value: '17', label: 'Industry career clusters' },
      { value: 'VR + WebXR', label: 'Headset & browser access' }
    ],
    useCases: [
      {
        title: 'Career Exploration Across 17 Clusters',
        scenario: 'Students step inside healthcare, engineering, skilled trades, and technology jobs through realistic hands-on CareerX tasks.',
        outcome: 'Aligns academic choices with verified strengths and market demand.',
        solution: 'CareerX Platform'
      },
      {
        title: '24/7 AI Career Coach & Interview Prep',
        scenario: 'Psychometric and skill profiles power tailored learning roadmaps and mock interviews accessible from any browser.',
        outcome: 'Scales individualized career advising across entire campuses.',
        solution: 'CareerX Platform'
      },
      {
        title: 'Virtual Robotics & Engineering Workstations',
        scenario: 'Learners wire circuits, maintain robotic arms, and test procedures in 3D labs with zero consumable waste.',
        outcome: 'Expands STEM lab throughput without multiplying physical kits.',
        solution: 'Custom XR & VR'
      },
      {
        title: 'Live Educator Cohort Dashboards',
        scenario: 'Instructors monitor active headset sessions, mastery scores, and compliance standards (FERPA, COPPA, GDPR).',
        outcome: 'Delivers accredited technical education with clear reporting.',
        solution: 'Training Platform'
      }
    ],
    recommendedService: 'training-platform'
  },
  {
    slug: 'real-estate',
    shortTitle: 'Real Estate & 3D',
    shortDesc: 'EKSON Spaces 1:1 VR walkthroughs',
    title: 'Real Estate & Architecture',
    tagline: 'Sell off-plan apartments, villas, and commercial spaces at true 1:1 scale before construction finishes.',
    heroImage: './assets/ekson/brands/spaces-showcase.jpg',
    gallery: [
      { src: './assets/ekson/brands/spaces-showcase.jpg', caption: '1:1 photorealistic coastal villa visualization' },
      { src: './assets/ekson/events/realestate-1.jpg', caption: 'Premium Real Estate Expo VR booth' },
      { src: './assets/ekson/events/realestate-2.jpg', caption: 'Live buyer walkthrough activation' }
    ],
    challenge:
      'Floor plans and static renders rarely give buyers confidence in ceiling height, daylight flow, or room proportions—especially overseas buyers who cannot visit physical model units. EKSON Spaces solves this with headset VR and instant browser links.',
    metrics: [
      { value: '1:1', label: 'True-scale architectural immersion' },
      { value: '0 Installs', label: 'Browser-ready WebXR tours' },
      { value: '200+', label: 'Apartments & villas recreated' }
    ],
    useCases: [
      {
        title: 'Off-Plan Villa & Apartment VR Walkthroughs',
        scenario: 'Buyers wear Meta Quest headsets inside sales galleries to walk fully furnished rooms with realistic daylight and finishes.',
        outcome: 'Accelerates buyer confidence and off-plan reservation velocity.',
        solution: 'EKSON Spaces'
      },
      {
        title: 'Remote & Overseas WebXR 360° Links',
        scenario: 'International investors open a single browser link on desktop or mobile to tour properties live—no headset or app download.',
        outcome: 'Unlocks cross-border sales pipelines with zero travel friction.',
        solution: 'EKSON Spaces'
      },
      {
        title: 'Showroom & Exhibition Booth Activations',
        scenario: 'Large-format developments showcase multiple unit types in one compact booth at real estate expos (with Kubix kiosk support).',
        outcome: 'Draws high-intent foot traffic without building costly mock-ups.',
        solution: 'EKSON Spaces'
      },
      {
        title: 'Design Review & Stakeholder Sign-Off',
        scenario: 'Architects and developers validate layout flow, material palettes, and lighting lines inside true-scale VR prior to build.',
        outcome: 'Eliminates expensive mid-construction change orders.',
        solution: 'Custom XR & VR'
      }
    ],
    recommendedService: 'custom-vr'
  },
  {
    slug: 'accessibility',
    shortTitle: 'Accessibility & Public',
    shortDesc: 'Xabilitys, AI Sign Avatar & adaptive rigs',
    title: 'Accessibility & Public Services',
    tagline: 'Remove physical and communication barriers for People of Determination through inclusive XR & AI.',
    heroImage: './assets/ekson/brands/xabilitys-showcase.jpg',
    gallery: [
      { src: './assets/ekson/brands/xabilitys-showcase.jpg', caption: 'Inclusive VR & two-way AI Sign Avatar kiosk' },
      { src: './assets/ekson/simulators/2dof-studio.jpg', caption: '2DOF wheelchair-accessible roll-on simulator' },
      { src: './assets/ekson/simulators/3dof-studio.jpg', caption: '3DOF radial-base adaptive motion platform' }
    ],
    challenge:
      'Millions of People of Determination across MENA face physical and communication barriers in public venues, education, recreation, and employment. Powered by EKSON, Xabilitys builds inclusive hardware and in-house AI communication systems designed with zero compromises.',
    metrics: [
      { value: '2-Way', label: 'Real-time AI Sign Avatar translation' },
      { value: 'No Transfer', label: 'Roll-on wheelchair simulator decks' },
      { value: '2DOF/3DOF', label: 'Adaptive hand & head controls' }
    ],
    useCases: [
      {
        title: 'Two-Way AI Sign Language Avatar Kiosks',
        scenario: 'Public service centers deploy camera-enabled screens where an AI avatar translates spoken/written language and live sign gestures both ways.',
        outcome: 'Enables dignified, independent face-to-face communication.',
        solution: 'Xabilitys AI'
      },
      {
        title: 'Adaptive Wheelchair Driving Simulators',
        scenario: 'Riders roll directly onto perforated steel ramps, remain in their own wheelchair, and drive using hand-only or head-tracking telemetry.',
        outcome: 'Opens motorsport and driving simulation safely to everyone.',
        solution: 'Motion Simulators'
      },
      {
        title: 'Virtual Heritage & Off-Road Exploration',
        scenario: 'Step-free VR tours let visitors experience the Pyramids, underwater reefs, and off-road trails free of stairs, sand, or terrain limits.',
        outcome: 'Delivers unforgettable inclusive tourism and leisure.',
        solution: 'Xabilitys VR'
      },
      {
        title: 'Life-Skills & Work-Readiness VR',
        scenario: 'Tailored cognitive, social-skill, and workplace modules help learners practice independent daily routines at their own comfort pace.',
        outcome: 'Supports inclusion, confidence, and employment readiness.',
        solution: 'Custom XR & VR'
      }
    ],
    recommendedService: 'motion-simulators'
  }
];
