import activistCatImg from '../assets/images/activist-cat.jpg'
import activistDogImg from '../assets/images/activist-dog.jpg'
import activistsCommunityImg from '../assets/images/activists-community.jpg'

export type GalleryIconKind = 'pulse' | 'community' | 'heart'

export interface ActivistGalleryItem {
  id: string
  title: string
  description: string
  speciesTag: string
  imageSrc: string
  imageAlt: string
  lightboxTitle: string
  icon: GalleryIconKind
  revealDelayMs: number
}

export interface ProjectMilestone {
  label: string
  status: 'done' | 'active' | 'pending'
}

export const ROTATING_PHRASES: readonly string[] = [
  'Coordinación ágil de alertas y rescates',
  'Cuidado para perros, gatos y toda mascota',
  'Red confiable para activistas y refugios',
  'Tecnología humana al servicio de cada vida',
]

export const LAUNCH_PROGRESS_TARGET = 42

export const PROJECT_MILESTONES: readonly ProjectMilestone[] = [
  { label: '✓ Diagnóstico con activistas', status: 'done' },
  { label: 'Diseño y desarrollo', status: 'active' },
  { label: 'Piloto comunitario', status: 'pending' },
]

export const ACTIVIST_GALLERY_ITEMS: readonly ActivistGalleryItem[] = [
  {
    id: 'atencion-oportuna',
    title: 'Atención oportuna',
    description:
      'Centraliza reportes y alertas urgentes para coordinar rescates de forma rápida y clara.',
    speciesTag: 'Perros',
    imageSrc: activistDogImg,
    imageAlt:
      'Activista acompañando con calma a un perro mestizo color miel rescatado en un centro luminoso',
    lightboxTitle: 'Contención y acompañamiento para perros rescatados',
    icon: 'pulse',
    revealDelayMs: 120,
  },
  {
    id: 'red-activistas',
    title: 'Red de activistas',
    description:
      'Conecta voluntarios, hogares temporales y refugios locales en un entorno sereno y organizado.',
    speciesTag: 'Perros y gatos',
    imageSrc: activistsCommunityImg,
    imageAlt:
      'Dos activistas al aire libre cuidando juntos a un perro mestizo terrier y a un gato atigrado en su transportadora',
    lightboxTitle: 'Voluntarios cuidando en equipo a perros y gatos',
    icon: 'community',
    revealDelayMs: 220,
  },
  {
    id: 'cuidado-responsable',
    title: 'Cuidado responsable',
    description:
      'Acompaña el historial médico, la recuperación y los procesos de adopción responsable.',
    speciesTag: 'Gatos',
    imageSrc: activistCatImg,
    imageAlt:
      'Activista sosteniendo con delicadeza a un gato naranja y blanco envuelto en una manta verde menta',
    lightboxTitle: 'Recuperación serena y cuidado clínico para felinos',
    icon: 'heart',
    revealDelayMs: 320,
  },
]

export const CONTACT_EMAIL = 'info@alertasasha.com'
export const CREATOR_URL = 'https://luisfersuarez.com'
export const CREATOR_LABEL = 'luisfersuarez.com'
