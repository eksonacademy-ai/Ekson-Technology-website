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
