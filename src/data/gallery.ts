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
