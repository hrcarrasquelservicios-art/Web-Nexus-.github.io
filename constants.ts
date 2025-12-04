import { Facebook, Instagram, Music, Send, MessageCircle, Globe, Bot, Cpu, Layers, Zap, Image as ImageIcon } from 'lucide-react';
import { SocialLink, ServiceItem } from './types';

export const SOCIAL_LINKS: SocialLink[] = [
  { name: 'Facebook', url: 'https://www.facebook.com/share/1FZioXmPCT/', icon: Facebook, color: 'text-blue-500 hover:text-blue-400 hover:shadow-blue-500/50' },
  { name: 'Instagram', url: 'https://www.instagram.com/nexuflowdynamics?igsh=NmR2dDVibGpmc3dr', icon: Instagram, color: 'text-pink-500 hover:text-pink-400 hover:shadow-pink-500/50' },
  { name: 'TikTok', url: 'https://www.tiktok.com/@hrcarrasquel', icon: Music, color: 'text-cyan-400 hover:text-cyan-300 hover:shadow-cyan-500/50' },
  { name: 'Telegram Trading', url: 'https://t.me/QuantF', icon: Send, color: 'text-blue-400 hover:text-blue-300 hover:shadow-blue-500/50' },
  { name: 'Telegram Edu', url: 'https://t.me/AULAMOTORIZADA', icon: MessageCircle, color: 'text-purple-400 hover:text-purple-300 hover:shadow-purple-500/50' },
];

export const SERVICES: ServiceItem[] = [
  { 
    title: 'Webs Futuristas', 
    description: 'Desarrollo web moderno, automatizado y de alto impacto visual.', 
    icon: Globe 
  },
  { 
    title: 'Bots Autónomos', 
    description: 'Agentes inteligentes que operan 24/7 sin descanso.', 
    icon: Bot 
  },
  { 
    title: 'Agentes IA', 
    description: 'Soluciones de IA personalizadas para escalar empresas.', 
    icon: Cpu 
  },
  { 
    title: 'Flujos n8n', 
    description: 'Automatización de procesos complejos con flujos inteligentes.', 
    icon: Layers 
  },
  { 
    title: 'Integraciones CRM', 
    description: 'Conexión total con Pancake.lat y Respond.io.', 
    icon: Zap 
  },
  { 
    title: 'Arte Generativo', 
    description: 'Creación de assets visuales con tecnología Gemini.', 
    icon: ImageIcon 
  },
];

export const CONTACT_EMAIL = "hrcarrasque.servicios@gmail.com";