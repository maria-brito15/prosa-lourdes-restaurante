import type { Testimonial } from '../types/business';

/**
 * Trechos literais de avaliações públicas do Google, atribuídos por nome + inicial do sobrenome.
 * Exibidos com 5 estrelas (confirmar que as avaliações de origem são nota 5). `verified: true` = conferido contra o texto original.
 * Antes de publicar, a administração deve confirmar que aceita a exibição (ver PENDENCIAS_CONTEUDO.md).
 */
const g = 'Avaliação no Google';
export const testimonials: Testimonial[] = [
  { id: 't-elisiane', quote: 'A comida é maravilhosa, feita com muito amor e carinho.', author: 'Elisiane F.', source: g, verified: true },
  { id: 't-guilherme', quote: 'Comida caseira de extrema qualidade, tempero, temperatura, preço e um atendimento acolhedor.', author: 'Guilherme M.', source: g, verified: true },
  { id: 't-wevherton', quote: 'Não só a prosa é boa como também a comida! Tempero delicioso, ambiente agradável e sou sempre muito bem atendido.', author: 'Wevherton M.', source: g, verified: true },
  { id: 't-fernanda', quote: 'Lugar muito aconchegante e acolhedor. Muitas variedades de salada e tempero excelente!', author: 'Fernanda C.', source: g, verified: true },
  { id: 't-diego', quote: 'Atendimento excepcional, deliciosa carne de lata, super recomendo!', author: 'Diego A.', source: g, verified: true },
];
