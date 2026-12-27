// Rebuilt file: the original was not in the upload.
// Sources: the components that read it, the images in public/assets, and eksontech.com.
// Please review all wording. If you still have the original file, use that instead.
import { asset } from '../utils/asset';

export const FORMS_CONFIG = {
  newsletterEndpoint: '',
  contactEndpoint: ''
};

const img = (p) => asset(`assets/ekson/${p}`);

export const CLIENTS = [
  ['TAFE', 'tafe.png'],
  ['Aldar', 'aldar.png'],
  ['BigCloud', 'bigcloud.png'],
  ['EMF', 'emf.png'],
  ['Aramco', 'aramco.svg'],
  ['3ON Group', '3on-group.svg']
].map(([name, file]) => ({ name, logo: img(`clients/${file}`) }));

const solution = (slug, name, category, shortDesc, text, highlights, logo, image, url, extra = {}) => ({
  slug,
  name,
  category,
  shortDesc,
  tagline: shortDesc,
  shortParagraph: text,
  highlights,
  logo: img(`brands/${logo}`),
  image: img(`brands/${image}`),
  websiteUrl: url || `/contact?subject=${encodeURIComponent(name + ' Inquiry')}`,
  websiteLabel: url ? 'Visit Website' : 'Ask About ' + name,
  ...extra
});

export const SOLUTIONS = [
  solution('careerx', 'CareerX', 'Career Development', 'AI-powered career pathways',
    'A career development platform that matches students with suitable career paths and builds personalized learning roadmaps.',
    ['Career path matching', 'Personalized learning roadmaps', 'Links universities with industry demand'],
    'careerx-logo.png', 'careerx.jpg', 'https://eksontech.com/project/careerx'),
  solution('xabilitys', 'Xabilitys', 'Accessibility', 'Innovation for everyone',
    'Immersive VR and AI solutions that make experiences accessible to people with disabilities.',
    ['Wheelchair motion simulators', 'AI Sign Avatar kiosk', 'Powered by EKSON Technology'],
    'xabilitys-logo-dark.png', 'axcel-ai.jpg', 'https://eksontech.com/project/xability-s'),
  solution('spaces', 'EKSON Spaces', 'Real Estate Visualization', 'Walk a property before it is built',
    'Turns apartment and villa designs into photorealistic 3D models you can explore in immersive VR.',
    ['Photorealistic 3D models', 'Room-by-room VR walkthroughs', 'True-to-scale preview before construction'],
    'spaces-logo.webp', 'spaces.jpg', 'https://eksontech.com/project/ekson-spaces'),
  solution('guidesift', 'GuideSift', 'Guidance Tools', 'A customized EKSON solution',
    'Contact the EKSON team to learn how GuideSift can support your organization.',
    ['Built and powered by EKSON Technology'],
    'guidesift-logo.svg', 'guidesift-showcase.jpg', ''),
  solution('workskillplus', 'WorkSkillPlus', 'Workforce Skills', 'A workforce skills solution',
    'Contact the EKSON team to learn how WorkSkillPlus can support your workforce.',
    ['Built and powered by EKSON Technology'],
    'workskillplus-logo.png', 'workskillplus.jpg', 'https://eksontech.com/project/workskillplus',
    { logoWordmark: 'WorkSkillPlus' }),
  solution('kubix', 'Kubix', 'Event Experiences', 'Interactive event experiences',
    'Virtual exhibitions, 360° tours, AR navigation and interactive booth games for brands and events.',
    ['Virtual exhibitions and 360° tours', 'AR navigation', 'Interactive booth games'],
    'kubix-logo.webp', 'kubix-showcase.jpg', 'https://eksontech.com/kubix/',
    { logoWordmark: 'Kubix' })
];

const simulator = (id, tabLabel, title, subtitle, description, specs, bullets, studio, reference) => ({
  id,
  tabLabel,
  title,
  subtitle,
  description,
  specs: specs.map(([label, value]) => ({ label, value })),
  bullets,
  studioImage: img(`simulators/${studio}`),
  referenceImage: img(`simulators/${reference}`),
  referenceNote: 'Studio render of the platform',
  whiteBackdrop: true
});

export const SIMULATORS = [
  simulator('2dof', '2DOF', '2DOF Motion Simulator', 'Two-axis platform',
    'A two degree-of-freedom motion platform with a wheelchair-accessible deck and ramp.',
    [['Motion', '2 axes'], ['Drive', 'Electric']],
    ['Wheelchair ramp access', 'Physical controls with motion feedback'],
    '2dof-studio.jpg', '2dof-a.jpg'),
  simulator('3dof', '3DOF', '3DOF Motion Simulator', 'Three-axis platform',
    'A three degree-of-freedom motion platform for richer movement, with accessible boarding.',
    [['Motion', '3 axes'], ['Drive', 'Electric']],
    ['Accessible deck with guard rails', 'Physical controls with motion feedback'],
    '3dof-studio.jpg', '3dof-a.jpg'),
  simulator('multiseater', 'Multi-Seater', 'Multi-Seater Simulator', 'Group experiences',
    'A shared motion platform that lets several participants take part in the same session.',
    [['Format', 'Multi-seat'], ['Drive', 'Electric']],
    ['Group training and activations', 'Shared display'],
    'multiseater-studio.jpg', 'multi-seater.jpg'),
  simulator('maverick', 'Maverick', 'Maverick Driving Simulator', 'Driving cockpit',
    'A motion cockpit with racing seat, wheel and large display for driving scenarios.',
    [['Format', 'Single seat'], ['Use', 'Driving']],
    ['Wheel and pedal controls', 'Large front display'],
    'maverick-studio.jpg', 'rig-hero.jpg')
];

const event = (id, title, category, summary, files) => {
  const photos = files.map((f) => img(`events/${f}.jpg`));
  return { id, title, category, summary, details: summary, photos, coverImage: photos[0] };
};

export const EVENTS = [
  event('malvern', 'Malvern College', 'Educational Technology Event',
    'Educational technology with interactive simulator experiences.', ['malvern-1', 'malvern-2']),
  event('cairo', 'Cairo University', 'Community Experience',
    'Interactive technology presented to students and the academic community.', ['cairo-1', 'cairo-2']),
  event('realestate', 'Premium Real Estate Expo', 'Real Estate Experience',
    '360° VR tours and interactive 3D previews of real estate projects.',
    ['realestate-1', 'realestate-2', 'realestate-3']),
  event('insomnia', 'Insomnia Egypt', 'Entertainment Activation',
    'Immersive gaming attractions for festival visitors.', ['insomnia-1', 'insomnia-2']),
  event('heliopolis', 'Heliopolis Activation', 'Live Activation',
    'EKSON simulators and VR demonstrated live.', ['heliopolis-1', 'heliopolis-2', 'heliopolis-3'])
];

// Add names here to show the collaborators strip on the Events page.
export const COLLABORATORS = [];

const BLOG = 'https://eksontech.com/blog/';
const visit = (id, date, image, title, excerpt, slug) => ({
  id,
  type: 'visit',
  typeLabel: 'Official Visit',
  date,
  author: 'EKSON Team',
  readTime: '1 min read',
  title,
  excerpt,
  image: img(`blog/${image}.jpg`),
  tags: ['Official Visit'],
  url: BLOG + slug,
  sections: [{ heading: 'Summary', paragraphs: [excerpt] }]
});

export const BLOG_POSTS = [
  visit('agritech', 'Jul 25, 2026', 'agritech', 'Sustainability Leaders Visit EKSON for AgriTech Innovation',
    'Hanaa Helmy and Rania Hafez visited EKSON to discuss innovation in sustainable agriculture.',
    'ekson-welcomes-sustainability-leaders-to-drive-agritech-innovation'),
  visit('hagras', 'Jul 7, 2026', 'hagras', 'Prof. Mohamed Hagras Visits to Advance Medical Simulation',
    'EKSON welcomed Prof. Dr. Mohamed Hagras to explore the next generation of healthcare training.',
    'building-e-learning-that-people-finish'),
  visit('delegation', 'Jul 1, 2026', 'medical-delegation', 'A 19-Member Medical Delegation Visits EKSON',
    'A medical delegation met EKSON to explore collaboration in medical training.',
    'why-immersive-training-sticks'),
  visit('kostis', 'Jun 15, 2026', 'kostis-vasiliki', 'Kostis Moschonas and Vasiliki Visit Egypt',
    'EKSON welcomed Kostis Moschonas and Vasiliki to build connections through innovation.',
    'ai-personalized-learning-at-scale')
];
