import {
  FaHtml5, FaCss3Alt, FaJs, FaPhp, FaLaravel, FaReact, FaNodeJs, FaGitAlt, FaDatabase,
  FaGithub, FaLinkedin, FaTwitter, FaInstagram, FaFacebook, FaYoutube,
  FaCode, FaFolderOpen, FaCalendarAlt, FaTrophy, FaSmile,
} from 'react-icons/fa';
import { SiMysql, SiTypescript, SiTailwindcss, SiNextdotjs, SiVuedotjs } from 'react-icons/si';

/**
 * Clé saisie dans l'admin → [composant d'icône, couleur].
 * Pour supporter une nouvelle icône, il suffit d'ajouter une ligne ici.
 */
const ICONS = {
  html5: [FaHtml5, '#e34f26'],
  css3: [FaCss3Alt, '#1572b6'],
  javascript: [FaJs, '#f7df1e'],
  typescript: [SiTypescript, '#3178c6'],
  php: [FaPhp, '#777bb4'],
  laravel: [FaLaravel, '#ff2d20'],
  react: [FaReact, '#61dafb'],
  nextjs: [SiNextdotjs, '#ffffff'],
  vue: [SiVuedotjs, '#42b883'],
  nodejs: [FaNodeJs, '#68a063'],
  tailwind: [SiTailwindcss, '#38bdf8'],
  mysql: [SiMysql, '#4479a1'],
  database: [FaDatabase, '#a78bfa'],
  git: [FaGitAlt, '#f05032'],
  github: [FaGithub, '#ffffff'],
  linkedin: [FaLinkedin, '#0a66c2'],
  twitter: [FaTwitter, '#1d9bf0'],
  instagram: [FaInstagram, '#e4405f'],
  facebook: [FaFacebook, '#1877f2'],
  youtube: [FaYoutube, '#ff0000'],
  folder: [FaFolderOpen, '#a78bfa'],
  code: [FaCode, '#a78bfa'],
  calendar: [FaCalendarAlt, '#a78bfa'],
  trophy: [FaTrophy, '#a78bfa'],
  smile: [FaSmile, '#a78bfa'],
};

const DEFAULT_ICON = [FaCode, '#a78bfa'];

export function getIcon(key) {
  return ICONS[key?.toLowerCase()] ?? DEFAULT_ICON;
}
