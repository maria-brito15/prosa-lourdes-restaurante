import type { Business } from '../types/business';

/**
 * ÚNICA fonte das informações comerciais.
 * Campo vazio / null = o site omite a informação ou adapta o CTA; nunca inventa dado.
 * Veja PENDENCIAS_CONTEUDO.md.
 */
export const business: Business = {
  name: 'Prosa Lourdes',
  shortName: 'Prosa',
  address: 'Rua São Paulo, 1966',
  neighborhood: 'Lourdes',
  city: 'Belo Horizonte',
  state: 'MG',
  postalCode: '30170-135',

  whatsappNumber: '5531985803227',
  phoneDisplay: '+55 31 98580-3227',

  ifoodUrl: 'https://www.ifood.com.br/delivery/belo-horizonte-mg/prosa-lourdes-centro',
  linktreeUrl: 'https://linktr.ee/prosalourdes?utm_source=ig&utm_medium=social&utm_content=link_in_bio',

  // [CONFIRMAR] URL oficial do Instagram (aparece no Linktree). Vazio = o site usa o Linktree.
  instagramUrl: '',
  // [CONFIRMAR] URL pública das avaliações (Google Maps). Vazio = botão "Ver avaliações" oculto.
  reviewsUrl: '',

  // Horários conforme o perfil do Prosa no Google (dezembro/2026). Ajuste aqui se mudarem.
  openingHours: [
    { days: 'Segunda a sábado', hours: '11h às 15h', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '11:00', closes: '15:00' },
    { days: 'Domingo', hours: 'Fechado', dayOfWeek: ['Sunday'], opens: '', closes: '', closed: true },
  ],

  // Informações do perfil no Google. Remova/edite o que deixar de valer.
  amenities: [
    { title: 'Como atendemos', items: ['Refeição no local', 'Buffet', 'Para viagem', 'Entrega', 'Aceita reservas'] },
    { title: 'Pagamento', items: ['Cartão de crédito e débito', 'Pagamento por aproximação (NFC)', 'Vale-refeição: Alelo, Pluxee, Ticket Restaurante e VR'] },
    { title: 'Ambiente', items: ['Familiar, bom para grupos', 'Mesas externas', 'Cães podem ficar na área externa'] },
  ],

  // [CONFIRMAR] Condições comerciais do buffet. null = não exibido.
  pricing: { perKg: null, fixed: null, conditions: null },
};

/** Aviso exibido apenas se `openingHours` for null. */
export const hoursNote = 'Atendimento no horário de almoço, de segunda a sábado. Confirme os horários pelo WhatsApp antes de vir.';

export const fullAddress = `${business.address}, ${business.neighborhood}, ${business.city} - ${business.state}, ${business.postalCode}`;

const query = encodeURIComponent(`${business.name}, ${fullAddress}, Brasil`);
export const mapsLink = `https://www.google.com/maps/search/?api=1&query=${query}`;
export const mapsEmbed = `https://www.google.com/maps?q=${query}&output=embed`;

/** Mensagens pré-preenchidas do WhatsApp. */
export const messages = {
  general: 'Olá! Conheci o Prosa Lourdes pelo site e gostaria de mais informações.',
  reservations: 'Olá! Gostaria de informações sobre reservas de mesa no Prosa Lourdes.',
  events: 'Olá! Gostaria de conversar sobre a possibilidade de realizar um evento no Prosa Lourdes.',
  reservationsEvents: 'Olá! Conheci o Prosa Lourdes pelo site e gostaria de informações sobre reservas e eventos.',
  info: 'Olá! Gostaria de conhecer melhor o funcionamento do restaurante.',
  hours: 'Olá! Gostaria de confirmar os horários de funcionamento do Prosa Lourdes.',
  menu: 'Olá! Gostaria de saber quais preparações estão disponíveis no buffet do Prosa Lourdes.',
} as const;

export const whatsappUrl = (message: string) =>
  `https://api.whatsapp.com/send/?phone=${business.whatsappNumber}&text=${encodeURIComponent(message)}&type=phone_number&app_absent=0`;

export const telUrl = `tel:+${business.whatsappNumber}`;
export const socialUrl = business.instagramUrl || business.linktreeUrl;
export const socialLabel = business.instagramUrl ? 'Instagram' : 'Linktree';
