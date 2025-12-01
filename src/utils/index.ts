export const navLinks = [
  {
    id: 1,
    name: "Projects",
    type: "finder",
  },
  {
    id: 2,
    name: "Testimonials",
    type: "testimonials",
  },
  {
    id: 3,
    name: "Contact",
    type: "contact",
  },
  {
    id: 4,
    name: "Resume",
    type: "resume",
  },
];

export const navIcons = [
  "icons/wifi.svg",
  "icons/user.svg",
  "icons/search.svg",
  "icons/mode.svg",
];

export const dockApps = [
  {
    id: "finder",
    name: "Portfolio", // was "Finder"
    icon: "images/finder.png",
    canOpen: true,
  },
  {
    id: "safari",
    name: "Articles", // was "Safari"
    icon: "images/safari.png",
    canOpen: true,
  },
  {
    id: "photos",
    name: "Gallery", // was "Photos"
    icon: "images/photos.png",
    canOpen: true,
  },
  {
    id: "contact",
    name: "Contact", // or "Get in touch"
    icon: "images/contact.png",
    canOpen: true,
  },
  {
    id: "terminal",
    name: "Skills", // was "Terminal"
    icon: "images/terminal.png",
    canOpen: true,
  },
  {
    id: "trash",
    name: "Archive", // was "Trash"
    icon: "images/trash.png",
    canOpen: false,
  },
];

export const INITIAL_Z_INDEX = 1000;

export const WINDOW_CONFIG = {
  finder: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  contact: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  resume: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  safari: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  photos: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  terminal: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  txtfile: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  imgfile: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
};

export const techStack = [
  { id: "frontend", name: "FrontEnd", stack: "React,Next.js,Typescript" },
  { id: "styling", name: "Styling", stack: "Tailwind , Saas , CSS" },
  { id: "backend", name: "Backend", stack: "NodeJS , Express , NestJS" },
  { id: "database", name: "Database", stack: "MongoDB,PostgreSQL" },
  { id: "devTools", name: "Dev Tools", stack: "Git , GitHub , Docker" },
];

export const FinderSideBar = [
  { name: "Resume", img: "icons/file.svg" },
  { name: "About me", img: "icons/info.svg" },
  { name: "Work", img: "icons/work.svg" },
];

export const Projects = [
  { name: "PrepWise" },
  { name: "BrainWave" },
  { name: "Velvet Pour" },
];
