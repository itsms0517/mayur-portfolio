// ============================================================
// CENTRAL PORTFOLIO DATA — edit everything here.
// Replace image URLs / text to make the site yours.
// ============================================================

export const IMAGES = {
  abstractCubes: "https://images.unsplash.com/photo-1622737133809-d95047b9e673?crop=entropy&cs=srgb&fm=jpg&q=85&w=1200",
  abstractOrb: "https://images.unsplash.com/photo-1622547748225-3fc4abd2cca0?crop=entropy&cs=srgb&fm=jpg&q=85&w=1200",
  abstractBlue: "https://images.unsplash.com/photo-1627637819794-fba32f82be16?crop=entropy&cs=srgb&fm=jpg&q=85&w=1200",
  abstractBlocks: "https://images.unsplash.com/photo-1651611243377-2c15b94ad613?crop=entropy&cs=srgb&fm=jpg&q=85&w=1200",
  portrait: "https://images.unsplash.com/photo-1782069326883-090221bfcd6e?crop=entropy&cs=srgb&fm=jpg&q=85&w=1200",
  posterMake: "https://images.unsplash.com/photo-1619632973808-4acf8041df42?crop=entropy&cs=srgb&fm=jpg&q=85&w=1200",
  posterLetterpress: "https://images.unsplash.com/photo-1581080247486-57989c1f14ab?crop=entropy&cs=srgb&fm=jpg&q=85&w=1200",
  posterG: "https://images.unsplash.com/photo-1610454059772-5c751844f937?crop=entropy&cs=srgb&fm=jpg&q=85&w=1200",
  posterBox: "https://images.unsplash.com/photo-1595142545813-06fee27f3dcb?crop=entropy&cs=srgb&fm=jpg&q=85&w=1200",
  brandStationery: "https://images.unsplash.com/photo-1590102426275-8d1c367070d3?crop=entropy&cs=srgb&fm=jpg&q=85&w=1200",
  brandCards: "https://images.unsplash.com/photo-1763705857736-2b4f16a33758?crop=entropy&cs=srgb&fm=jpg&q=85&w=1200",
  brandDuo: "https://images.unsplash.com/photo-1777652918753-d66882b15391?crop=entropy&cs=srgb&fm=jpg&q=85&w=1200",
  brandPackaging: "https://images.unsplash.com/photo-1759563874665-ffa9dfbd0205?crop=entropy&cs=srgb&fm=jpg&q=85&w=1200",
  social1: "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?crop=entropy&cs=srgb&fm=jpg&q=85&w=1200",
  social2: "https://images.unsplash.com/photo-1683721003111-070bcc053d8b?crop=entropy&cs=srgb&fm=jpg&q=85&w=1200",
  social3: "https://images.unsplash.com/photo-1616469829935-c2f33ebd89b8?crop=entropy&cs=srgb&fm=jpg&q=85&w=1200",
  social4: "https://images.unsplash.com/photo-1611262588024-d12430b98920?crop=entropy&cs=srgb&fm=jpg&q=85&w=1200",
  uiAnalytics: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=srgb&fm=jpg&q=85&w=1400",
  uiEmployer: "https://images.unsplash.com/photo-1763718528755-4bca23f82ac3?crop=entropy&cs=srgb&fm=jpg&q=85&w=1400",
  uiChart: "https://images.unsplash.com/photo-1686061592689-312bbfb5c055?crop=entropy&cs=srgb&fm=jpg&q=85&w=1400",
  uiWireframe: "https://images.unsplash.com/photo-1680016661694-1cd3faf31c3a?crop=entropy&cs=srgb&fm=jpg&q=85&w=1400",
  uiMobile: "https://images.unsplash.com/photo-1783195016858-196aa1a7c76a?crop=entropy&cs=srgb&fm=jpg&q=85&w=1200",
  uiDash: "https://images.unsplash.com/photo-1782328525381-45db8b20bb59?crop=entropy&cs=srgb&fm=jpg&q=85&w=1400",
};

export const PROFILE = {
  name: "Mayur",
  roles: ["Graphic Designer", "UI/UX Designer", "Visual Creative"],
  location: "Based in India",
  availability: "Available for creative opportunities",
  email: "hello@mayur.design",
  bio: "I'm a multidisciplinary designer focused on creating engaging visual experiences across branding, digital design, social media and user interfaces. I combine visual creativity with technology to create work that looks strong and communicates clearly.",
  socials: {
    instagram: "https://instagram.com",
    linkedin: "https://linkedin.com",
    behance: "https://behance.net",
    github: "https://github.com",
  },
};

export const STATS = [
  { value: 20, suffix: "+", label: "Design Projects" },
  { value: 10, suffix: "+", label: "Social Media Campaigns" },
  { value: 5, suffix: "+", label: "UI/UX Projects" },
  { value: 8, suffix: "+", label: "Design Tools" },
];

export const FILTERS = [
  { id: "all", label: "All" },
  { id: "graphic", label: "Graphic Design" },
  { id: "branding", label: "Branding" },
  { id: "social", label: "Social Media" },
  { id: "posters", label: "Posters" },
  { id: "uiux", label: "UI/UX" },
  { id: "motion", label: "Motion" },
];

export const PROJECTS = [
  {
    id: 1, title: "Aether Brand Identity", category: "branding", categoryLabel: "Brand Identity", year: "2026",
    span: "full", description: "Complete visual identity system for a modern lifestyle brand — logo, palette and full stationery suite.",
    thumbnail: IMAGES.brandPackaging, heroImage: IMAGES.brandPackaging,
    tools: ["Illustrator", "Photoshop"], tags: ["Branding", "Identity", "Print"],
    role: "Brand & Visual Designer", duration: "6 Weeks",
    objective: "Build a cohesive identity that feels premium yet approachable across print and digital touchpoints.",
    galleryImages: [IMAGES.brandStationery, IMAGES.brandCards, IMAGES.brandDuo],
    outcome: "A flexible identity system adopted across packaging, social and web — improving brand recall in early testing.",
  },
  {
    id: 2, title: "Bloom Social Campaign", category: "social", categoryLabel: "Social Media", year: "2026",
    span: "tall", description: "A month-long content system of posts, stories and reel covers for a product launch.",
    thumbnail: IMAGES.social1, heroImage: IMAGES.social1,
    tools: ["Photoshop", "Figma", "Canva"], tags: ["Social", "Campaign", "Content"],
    role: "Social Media Designer", duration: "4 Weeks",
    objective: "Create a scroll-stopping content system that stays consistent across 30+ assets.",
    galleryImages: [IMAGES.social2, IMAGES.social3, IMAGES.social4],
    outcome: "Engagement lifted noticeably through the launch window with a strongly consistent visual language.",
  },
  {
    id: 3, title: "Rhythm Event Poster", category: "posters", categoryLabel: "Poster Design", year: "2025",
    span: "tall", description: "Typographic poster series for a music & culture event, exploring bold grids and contrast.",
    thumbnail: IMAGES.posterMake, heroImage: IMAGES.posterMake,
    tools: ["Illustrator", "Photoshop"], tags: ["Poster", "Typography", "Print"],
    role: "Graphic Designer", duration: "2 Weeks",
    objective: "Communicate energy and rhythm through pure typography and colour tension.",
    galleryImages: [IMAGES.posterG, IMAGES.posterBox, IMAGES.posterLetterpress],
    outcome: "Poster series used across print and digital placements for the event campaign.",
  },
  {
    id: 4, title: "Pulse Digital Campaign", category: "social", categoryLabel: "Digital Campaign", year: "2026",
    span: "wide", description: "Cross-platform digital campaign creatives connecting brand story with performance goals.",
    thumbnail: IMAGES.social3, heroImage: IMAGES.social3,
    tools: ["Figma", "Photoshop"], tags: ["Digital", "Campaign", "Ads"],
    role: "Digital Designer", duration: "5 Weeks",
    objective: "Translate one core message into a system of platform-native ad creatives.",
    galleryImages: [IMAGES.social1, IMAGES.social2, IMAGES.social4],
    outcome: "A modular creative kit that scaled cleanly across formats and placements.",
  },
  {
    id: 5, title: "College Staff Management System", category: "uiux", categoryLabel: "UI/UX Case Study", year: "2025",
    span: "wide", description: "End-to-end product design for a staff management dashboard — from research to prototype.",
    thumbnail: IMAGES.uiEmployer, heroImage: IMAGES.uiEmployer,
    tools: ["Figma", "FigJam"], tags: ["UI/UX", "Product", "Dashboard"],
    role: "UI/UX Designer", duration: "8 Weeks",
    objective: "Reduce administrative overhead for college staff with a clear, role-based dashboard.",
    galleryImages: [IMAGES.uiWireframe, IMAGES.uiChart, IMAGES.uiAnalytics],
    outcome: "A validated prototype with a clean information architecture, ready for development handoff.",
    caseStudy: true,
    steps: ["Discover", "Research", "User Flow", "Wireframes", "UI Design", "Prototype", "Development"],
  },
  {
    id: 6, title: "Nova Mobile App Concept", category: "uiux", categoryLabel: "Mobile Concept", year: "2026",
    span: "tall", description: "A minimalist finance app concept exploring calm colour, clear hierarchy and motion.",
    thumbnail: IMAGES.uiMobile, heroImage: IMAGES.uiMobile,
    tools: ["Figma", "Protopie"], tags: ["Mobile", "UI/UX", "Concept"],
    role: "Product Designer", duration: "3 Weeks",
    objective: "Design a friendly finance experience that makes complex data feel effortless.",
    galleryImages: [IMAGES.uiDash, IMAGES.uiChart, IMAGES.uiAnalytics],
    outcome: "A polished concept demonstrating a scalable component library and motion language.",
  },
  {
    id: 7, title: "Frame Magazine Layout", category: "graphic", categoryLabel: "Print / Editorial", year: "2025",
    span: "tall", description: "Editorial layout system for an independent design magazine with strong typographic grids.",
    thumbnail: IMAGES.posterLetterpress, heroImage: IMAGES.posterLetterpress,
    tools: ["InDesign", "Photoshop"], tags: ["Editorial", "Print", "Layout"],
    role: "Editorial Designer", duration: "4 Weeks",
    objective: "Craft a rhythmic reading experience that balances imagery with editorial typography.",
    galleryImages: [IMAGES.posterMake, IMAGES.posterG, IMAGES.posterBox],
    outcome: "A reusable layout grid that keeps every spread cohesive yet distinct.",
  },
  {
    id: 8, title: "Fragments Creative Poster", category: "posters", categoryLabel: "Creative Design", year: "2026",
    span: "wide", description: "Experimental poster blending photo manipulation with expressive type.",
    thumbnail: IMAGES.posterBox, heroImage: IMAGES.posterBox,
    tools: ["Photoshop", "Illustrator"], tags: ["Poster", "Experimental", "Photo"],
    role: "Graphic Designer", duration: "1 Week",
    objective: "Push composition and colour into an emotive, gallery-ready piece.",
    galleryImages: [IMAGES.posterMake, IMAGES.posterG, IMAGES.abstractBlocks],
    outcome: "A standout piece exploring the edges of layout and colour theory.",
  },
  {
    id: 9, title: "Insight Dashboard UI", category: "uiux", categoryLabel: "Web Interface", year: "2026",
    span: "wide", description: "A data-rich analytics dashboard designed for clarity at a glance.",
    thumbnail: IMAGES.uiAnalytics, heroImage: IMAGES.uiAnalytics,
    tools: ["Figma"], tags: ["UI/UX", "Dashboard", "Web"],
    role: "UI Designer", duration: "3 Weeks",
    objective: "Make dense analytics readable through hierarchy, spacing and restraint.",
    galleryImages: [IMAGES.uiChart, IMAGES.uiDash, IMAGES.uiEmployer],
    outcome: "A clean, scalable design system for a modern SaaS analytics product.",
  },
  {
    id: 10, title: "Kinetic Visual Experiment", category: "motion", categoryLabel: "Visual Experiment", year: "2026",
    span: "full", description: "A self-initiated exploration of abstract 3D form, colour and motion.",
    thumbnail: IMAGES.abstractBlocks, heroImage: IMAGES.abstractBlocks,
    tools: ["Blender", "After Effects"], tags: ["Motion", "3D", "Experiment"],
    role: "Motion / Visual Designer", duration: "Ongoing",
    objective: "Explore how form and colour can move with rhythm and intent.",
    galleryImages: [IMAGES.abstractCubes, IMAGES.abstractOrb, IMAGES.abstractBlue],
    outcome: "An ongoing playground fueling technique for client-facing motion work.",
  },
];

export const GRAPHIC_CATEGORIES = ["Social Media", "Posters", "Print Design", "Campaign Design", "Photo Manipulation", "Creative Design"];

export const BRANDING_BLOCKS = [
  { label: "Logo System", image: IMAGES.brandPackaging },
  { label: "Color System", image: IMAGES.brandCards },
  { label: "Typography", image: IMAGES.posterG },
  { label: "Application", image: IMAGES.brandStationery },
];

export const BRAND_COLORS = ["#080808", "#B7FF3C", "#F5F5F5", "#888888", "#252525"];

export const PROCESS = [
  { n: "01", title: "Discover", text: "Understand goals, audience and constraints." },
  { n: "02", title: "Research", text: "Explore references, competitors and insights." },
  { n: "03", title: "Ideate", text: "Sketch directions and shape the concept." },
  { n: "04", title: "Design", text: "Craft the visual system with precision." },
  { n: "05", title: "Test", text: "Refine through feedback and iteration." },
  { n: "06", title: "Deliver", text: "Ship polished, production-ready assets." },
];

export const SKILLS = [
  { group: "Graphic Design", items: ["Graphic Design", "Branding", "Typography", "Layout Design", "Photo Manipulation", "Visual Communication"] },
  { group: "UI/UX", items: ["Wireframing", "User Flow", "UI Design", "Prototyping", "Design Systems", "Responsive Design"] },
  { group: "Digital", items: ["Social Media Design", "Content Design", "Motion Graphics", "Web Design", "HTML", "CSS"] },
];

export const TOOLS = [
  { name: "Adobe Illustrator", specs: ["Vector Art", "Logos", "Illustration"] },
  { name: "Adobe Photoshop", specs: ["Photo Edit", "Compositing", "Retouch"] },
  { name: "Figma", specs: ["UI Design", "Wireframing", "Prototyping"] },
  { name: "Canva", specs: ["Social", "Quick Content", "Templates"] },
  { name: "Lightroom", specs: ["Color Grade", "Photography", "Presets"] },
  { name: "HTML", specs: ["Structure", "Semantics", "Markup"] },
  { name: "CSS", specs: ["Styling", "Layout", "Animation"] },
  { name: "JavaScript", specs: ["Interaction", "Logic", "Motion"] },
];

export const TIMELINE = [
  { year: "2026", items: ["Graphic Design", "Social Media Design", "UI/UX Projects"] },
  { year: "2025", items: ["College Design Projects", "Magazine Design", "Event Branding"] },
];

export const PLAYGROUND = [
  { title: "Typography Experiments", image: IMAGES.posterMake },
  { title: "AI Experiments", image: IMAGES.abstractOrb },
  { title: "Poster Experiments", image: IMAGES.posterBox },
  { title: "Photo Manipulation", image: IMAGES.abstractBlue },
  { title: "UI Concepts", image: IMAGES.uiMobile },
  { title: "Motion Experiments", image: IMAGES.abstractBlocks },
];

export const PROJECT_TYPES = ["Branding", "Graphic Design", "UI/UX", "Social Media", "Other"];
