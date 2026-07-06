import { Layout, Code2, Smartphone, Terminal } from "lucide-react";
import {
  SiReact,
  SiVite,
  SiNodedotjs,
  SiJavascript,
  SiMapbox,
  SiSupabase,
  SiCloudflare,
  SiTailwindcss,
  SiShadcnui,
  SiMaplibre,
  SiThreedotjs,
  SiFfmpeg,
  SiStripe,
  SiGithub,
  SiGit
} from "react-icons/si";

export const SERVICES = [
  {
    id: "platform-dev",
    title: "Desarrollo de Plataformas e Infraestructura web",
    description: "Creación de infraestructuras web robustas, rápidas y seguras adaptadas a las necesidades del negocio.",
    icon: Code2,
  },
  {
    id: "ai-integration",
    title: "Integración de IA y Automatizaciones",
    description: "Conexión de modelos inteligentes y flujos automáticos para eficientar procesos y operaciones.",
    icon: Terminal,
  },
  {
    id: "3d-integration",
    title: "Diseño e Integración de 3D para experiencias web",
    description: "Experiencias interactivas inmersivas en el navegador utilizando tecnologías WebGL de última generación.",
    icon: Layout,
  },
  {
    id: "gamification",
    title: "Creación de Sistemas de Gamificacion",
    description: "Estrategias lúdicas aplicadas al software para aumentar la retención, el engagement y la fidelidad de usuarios.",
    icon: Smartphone,
  },
];

export const PROJECTS = [
  {
    id: "mixooh",
    title: "Mixooh",
    description: "Marketplace de publicidad exterior con vista de mapas interactivos con multiroles",
    image: "/images/mixooh-mokup.webp",
    link: "https://jmt-infinite.vercel.app/",
    tags: ["nextjs", "maplibre JS", "react", "tailwind.css"],
  },
  {
    id: "practooh",
    title: "Practooh",
    description: "La plataforma que transforma tus propuestas de vallas móviles en experiencias 3D interactivas",
    image: "/images/practooh-mokup.webp",
    link: "https://practooh.com",
    tags: ["react", "react three fiber", "maplibre JS", "tailwind.css"],
  },
  {
    id: "vidiooh",
    title: "Vidiooh",
    description: "Software de Optimización para Pantallas LED, permite realizar videos a partir de Imagen.",
    image: "/images/vidiooh-mokup.webp",
    link: "https://vidiooh.com",
    tags: ["react", "ffmpeg", "nodejs", "tailwind.css"],
  },
  {
    id: "uniooh",
    title: "Uniooh",
    description: "Herramienta para equipos de ventas que agilizar las cotizaciones de espacios publicitarios",
    image: "/images/uniooh-mokup.webp",
    link: "https://uniooh.vercel.app/",
    tags: ["react", "konvaJS"],
  },
];

export const LOGOS = [
  { name: "React", icon: SiReact },
  { name: "Vite", icon: SiVite },
  { name: "Node.js", icon: SiNodedotjs },
  { name: "JavaScript", icon: SiJavascript },
  { name: "Mapbox", icon: SiMapbox },
  { name: "Supabase", icon: SiSupabase },
  { name: "Cloudflare", icon: SiCloudflare },
  { name: "Tailwind CSS", icon: SiTailwindcss },
  { name: "Shadcn UI", icon: SiShadcnui },
  { name: "MapLibre", icon: SiMaplibre },
  { name: "R3Fiber", icon: SiThreedotjs },
  { name: "FFmpeg", icon: SiFfmpeg },
  { name: "Stripe", icon: SiStripe },
  { name: "GitHub", icon: SiGithub },
  { name: "Git", icon: SiGit },
];

export const CONTACT_INFO = {
  whatsappNumber: "51972417095",
  email: "luismelchor44@gmail.com",
  github: "https://github.com",
  linkedin: "https://linkedin.com",
  defaultMessage: "Hola, me interesa conversar contigo sobre la creación de una solución web. ¿Cuándo tienes disponibilidad?",
};
