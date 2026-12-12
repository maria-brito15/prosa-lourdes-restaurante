export interface OpeningHoursEntry {
  /** Ex.: "Segunda a sábado" */
  days: string;
  /** Ex.: "11h às 15h" */
  hours: string;
  /** JSON-LD (schema.org) */
  dayOfWeek: string[];
  opens: string;
  closes: string;
  /** true = dia fechado (exibido, mas omitido do JSON-LD). */
  closed?: boolean;
}

export interface Business {
  name: string;
  shortName: string;
  address: string;
  neighborhood: string;
  city: string;
  state: string;
  postalCode: string;
  /** Somente dígitos com DDI+DDD. */
  whatsappNumber: string;
  /** Telefone para exibição. */
  phoneDisplay: string;
  ifoodUrl: string;
  linktreeUrl: string;
  /** Perfil oficial no Instagram. Vazio = não confirmado (link não é exibido). */
  instagramUrl: string;
  /** Página pública de avaliações (Google). Vazio = botão oculto. */
  reviewsUrl: string;
  /** null = horários ainda não confirmados (a interface exibe aviso neutro e o JSON-LD omite). */
  openingHours: OpeningHoursEntry[] | null;
  /** Condições do buffet — só exibidas quando preenchidas e confirmadas. */
  /** Comodidades confirmadas no perfil do Google do restaurante. */
  amenities: { title: string; items: string[] }[];
  pricing: { perKg: string | null; fixed: string | null; conditions: string | null };
}

export type MenuCategory = 'quentes' | 'carnes' | 'saladas' | 'acompanhamentos' | 'especialidades';

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  description?: string;
  /** Arquivo em src/assets/images/ (ou subpasta). Ausente = placeholder da marca. */
  image?: string;
  /** 'confirm' = disponibilidade ainda a confirmar. */
  availability: 'confirm' | 'yes' | 'no';
  featured?: boolean;
  /** Só preencher com preço confirmado. */
  price?: string;
}

export type GalleryCategory = 'pratos' | 'buffet' | 'saladas' | 'ambiente' | 'equipe';

export interface GalleryItem {
  id: string;
  /** Arquivo em src/assets/images/. Ausente = placeholder da marca. */
  file?: string;
  alt: string;
  /** Rótulo do conteúdo esperado, exibido no placeholder. */
  label: string;
  category: GalleryCategory;
  size: 'tall' | 'wide' | 'square' | 'feature';
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  source?: string;
  /** Só true após confirmar autenticidade, autorização e atribuição. */
  verified: boolean;
}

export interface TeamMember { id: string; name: string; role: string; file?: string }
