/**
 * Slots de imagem fixos do site. Salve o arquivo em src/assets/images/ com o nome exato
 * e ele substitui o placeholder automaticamente.
 */
export const slots = {
  hero: { file: 'hero-buffet.jpg', label: 'Fotografia principal do Prosa', alt: 'Buffet do Prosa Lourdes com preparações caseiras' },
  hero2: { file: 'hero-prato.jpg', label: 'Prato montado', alt: 'Prato montado com comida caseira no Prosa Lourdes' },
  ambiente: { file: 'ambiente.jpg', label: 'Ambiente do salão', alt: 'Salão do Prosa Lourdes, acolhedor e cheio de luz' },
  cozinha: { file: 'cozinha.jpg', label: 'Cozinha', alt: 'Cozinha do Prosa Lourdes durante o preparo' },
  equipe: { file: 'equipe.jpg', label: 'Nossa equipe', alt: 'Equipe do Prosa Lourdes' },
  proprietaria: { file: 'proprietaria.jpg', label: 'Proprietária', alt: 'Proprietária do Prosa Lourdes' },
  buffetPano: { file: 'buffet-panoramico.jpg', label: 'Buffet panorâmico', alt: 'Vista panorâmica do buffet do Prosa Lourdes' },
  saladas: { file: 'saladas.jpg', label: 'Saladas', alt: 'Saladas frescas do buffet do Prosa Lourdes' },
  carnes: { file: 'carnes.jpg', label: 'Carnes', alt: 'Carnes preparadas no Prosa Lourdes' },
  quentes: { file: 'pratos-quentes.jpg', label: 'Pratos quentes', alt: 'Pratos quentes do buffet do Prosa Lourdes' },
  acompanhamentos: { file: 'acompanhamentos.jpg', label: 'Acompanhamentos', alt: 'Arroz e acompanhamentos do Prosa Lourdes' },
  delivery: { file: 'delivery.jpg', label: 'Marmita / delivery', alt: 'Refeição do Prosa Lourdes para levar' },
  final: { file: 'mesa-final.jpg', label: 'Mesa posta', alt: 'Mesa posta no Prosa Lourdes' },
} as const;
