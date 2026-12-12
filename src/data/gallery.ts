import type { GalleryItem } from '../types/business';

export const galleryCategories = [
  { id: 'pratos', label: 'Pratos' },
  { id: 'buffet', label: 'Buffet' },
  { id: 'saladas', label: 'Saladas' },
  { id: 'ambiente', label: 'Ambiente' },
  { id: 'equipe', label: 'Nossa equipe' },
] as const;

/**
 * Para usar uma foto real: salve em src/assets/images/gallery/ e informe o nome em `file`.
 * Quando houver ao menos uma foto real, apenas os itens com foto são exibidos.
 * Itens sem `file` aparecem como placeholders da marca.
 */
export const gallery: GalleryItem[] = [
  // Fotos reais (arquivos em src/assets/images/, não versionados)
  { id: 'r-buffet', file: 'buffet-panoramico.jpg', category: 'buffet', size: 'feature', label: 'Buffet', alt: 'Buffet do Prosa Lourdes com pratos quentes, arroz e saladas' },
  { id: 'r-saladas', file: 'hero-buffet.jpg', category: 'saladas', size: 'wide', label: 'Saladas', alt: 'Mesa de saladas variadas do Prosa Lourdes' },
  { id: 'r-prato', file: 'hero-prato.jpg', category: 'pratos', size: 'wide', label: 'Prato com bife e ovo', alt: 'Prato com arroz, feijão, farofa, bife acebolado e ovo frito' },
  { id: 'r-acomp', file: 'acompanhamentos.jpg', category: 'buffet', size: 'wide', label: 'Acompanhamentos', alt: 'Panelas do buffet com farofa, couve, banana frita e outros acompanhamentos' },
  { id: 'r-tutu1', file: 'tutu-a-mineira-1.jpg', category: 'pratos', size: 'square', label: 'Tutu à mineira', alt: 'Tutu à mineira com ovos cozidos, linguiça e cebolinha' },
  { id: 'r-chips', file: 'batata-chips.jpg', category: 'pratos', size: 'square', label: 'Batata chips', alt: 'Batata chips dourada servida numa travessa' },
  { id: 'r-tutu2', file: 'tutu-a-mineira-2.jpg', category: 'pratos', size: 'tall', label: 'Tutu à mineira', alt: 'Tutu à mineira coberto de cebolinha e ovos cozidos' },
  { id: 'r-ambiente', file: 'ambiente.jpg', category: 'ambiente', size: 'wide', label: 'Ambiente', alt: 'Cantinho do salão do Prosa Lourdes com estante, livros e girassóis' },

  // Placeholders (somem automaticamente enquanto houver ao menos uma foto real)
  { id: 'g-buffet-1', category: 'buffet', size: 'feature', label: 'Buffet completo', alt: 'Buffet do Prosa Lourdes com preparações do dia' },
  { id: 'g-salada-1', category: 'saladas', size: 'tall', label: 'Saladas', alt: 'Saladas variadas do buffet do Prosa Lourdes' },
  { id: 'g-prato-1', category: 'pratos', size: 'square', label: 'Prato montado', alt: 'Prato montado no buffet do Prosa Lourdes' },
  { id: 'g-carne-1', category: 'pratos', size: 'wide', label: 'Carnes', alt: 'Carnes preparadas no Prosa Lourdes' },
  { id: 'g-quentes-1', category: 'buffet', size: 'square', label: 'Pratos quentes', alt: 'Preparações quentes do buffet do Prosa Lourdes' },
  { id: 'g-salada-2', category: 'saladas', size: 'square', label: 'Saladas', alt: 'Saladas coloridas do Prosa Lourdes' },
  { id: 'g-ambiente-1', category: 'ambiente', size: 'wide', label: 'Ambiente', alt: 'Salão do Prosa Lourdes, em Lourdes' },
  { id: 'g-acomp-1', category: 'pratos', size: 'tall', label: 'Acompanhamentos', alt: 'Arroz e acompanhamentos do Prosa Lourdes' },
  { id: 'g-equipe-1', category: 'equipe', size: 'square', label: 'Nossa equipe', alt: 'Equipe do Prosa Lourdes' },
];
