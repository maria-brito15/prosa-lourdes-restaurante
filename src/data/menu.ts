import type { MenuCategory, MenuItem } from '../types/business';

/** Categorias exibidas na seção Cardápio. Textos genéricos: não citam pratos específicos. */
export const menuCategories: { id: MenuCategory; label: string; text: string; placeholder: string }[] = [
  { id: 'quentes', label: 'Pratos quentes', text: 'Preparações quentes do nosso buffet.', placeholder: 'Pratos quentes' },
  { id: 'carnes', label: 'Carnes', text: 'Carnes preparadas na casa.', placeholder: 'Carnes' },
  { id: 'saladas', label: 'Saladas', text: 'Saladas frescas e variadas.', placeholder: 'Saladas' },
  { id: 'acompanhamentos', label: 'Acompanhamentos', text: 'Arroz e companhias para completar o prato.', placeholder: 'Acompanhamentos' },
];

/**
 * Preparações cadastradas. Adicione itens APENAS com nomes confirmados pela administração.
 * - image: nome do arquivo em src/assets/images/ (opcional)
 * - availability: 'confirm' (a confirmar) | 'yes' | 'no'
 * - price: somente se confirmado
 */
export const menuItems: MenuItem[] = [
  {
    id: 'carne-de-lata',
    name: 'Carne de lata',
    category: 'especialidades',
    description: 'Lembrada pelos clientes e, segundo a casa, uma referência do Prosa.',
    image: 'carne-de-lata.jpg',
    availability: 'confirm',
    featured: true,
  },
];

/**
 * Cardápio diário. null = nenhuma informação atualizada (o site exibe o aviso padrão).
 * Quando houver, ex.: { date: '2026-12-12', items: ['...'] }
 */
export const dailyMenu: { date: string; items: string[] } | null = null;

export const dailyMenuNotice = 'Nosso buffet é preparado diariamente. Consulte a equipe para conhecer as opções disponíveis.';
