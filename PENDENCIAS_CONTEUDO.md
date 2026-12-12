# Pendências de conteúdo — Prosa Lourdes

O site está completo com placeholders. Nada abaixo foi inventado: cada item aguarda confirmação ou material do Prosa.

## Fotografias (salvar em `src/assets/images/`, JPG/PNG/WebP, lado maior ≥ 2000 px)

O arquivo com o nome exato substitui o placeholder automaticamente (build gera AVIF/WebP responsivos).
A captura de tela do Instagram **não** foi usada como imagem: precisamos dos arquivos originais.

| Imagem | Seção | Arquivo | Formato recomendado |
|---|---|---|---|
| Fotografia principal do Prosa (buffet/prato real) | Hero | `hero-buffet.jpg` (`src/data/images.ts`) | vertical 4:5 |
| Prato montado | Hero (detalhe) | `hero-prato.jpg` | quadrada |
| Ambiente do salão | O Prosa | `ambiente.jpg` | vertical 5:6 |
| Cozinha | O Prosa | `cozinha.jpg` | quadrada |
| Proprietária (se autorizada) | O Prosa | `proprietaria.jpg` ou `src/data/team.ts` | quadrada, rosto centralizado |
| Equipe (se autorizada) | Galeria | `src/data/gallery.ts` | qualquer |
| Buffet panorâmico | Buffet | `buffet-panoramico.jpg` | horizontal 16:9 |
| Saladas | Buffet / Cardápio | `saladas.jpg` | horizontal 4:3 e vertical 4:5 |
| Carnes | Buffet / Cardápio | `carnes.jpg` | horizontal 4:3 e vertical 4:5 |
| Pratos quentes | Cardápio | `pratos-quentes.jpg` | vertical 4:5 |
| Acompanhamentos | Cardápio | `acompanhamentos.jpg` | vertical 4:5 |
| Carne de lata | Cardápio (destaque) | `carne-de-lata.jpg` (`src/data/menu.ts`) | horizontal 4:3 |
| Marmita / delivery | Delivery | `delivery.jpg` | quadrada |
| Mesa posta / ambiente | CTA final | `mesa-final.jpg` | horizontal larga |
| Fotos da galeria (pratos, buffet, saladas, ambiente, equipe) | Galeria | `src/data/gallery.ts` (campo `file`, em `src/assets/images/gallery/`) | mistura de verticais, horizontais e quadradas |

Ao publicar a primeira foto real da galeria, os placeholders da galeria deixam de aparecer; só categorias com foto real ficam nos filtros.

## Informações comerciais (`src/config/business.ts`)

- **Horários**: aplicados conforme o perfil do Google (seg–sáb 11h–15h, domingo fechado), inclusive no JSON-LD. Confirmar se valem para feriados/eventos e se "aceita reservas" e as formas de pagamento seguem atuais.
- **Preço por quilo, preço fixo e condições** (`pricing`): relato de clientes cita consumo por quilo e preço fixo com regra de carne. **Não publicado** até a administração confirmar.
- **Instagram oficial** (`instagramUrl`): hoje o site aponta para o Linktree.
- **Link das avaliações públicas** (`reviewsUrl`): habilita o botão “Ver avaliações públicas”.
- **Domínio final**: definir `SITE_URL` no Netlify (canonical, Open Graph, sitemap).

## Cardápio (`src/data/menu.ts`)

- Nomes de pratos, descrições e preços confirmados (nenhum foi inventado).
- **Carne de lata**: confirmar se está disponível sempre/em quais dias (`availability`) e se o preço pode ser exibido.
- **Cardápio do dia** (`dailyMenu`): hoje `null`; o aviso “Nosso buffet é preparado diariamente…” só deve permanecer se for verdadeiro. Não há atualização em tempo real.

## Conteúdo institucional

- **História do Prosa** e da proprietária (origem, fundação, trajetória): não foi escrita. Há um espaço reservado em `About.astro`.
- "Caldos próprios e tempero caseiro" e a frase do alho/sal/amor vêm de respostas da proprietária no Google (recentes) e já estão na seção de filosofia; confirmar que podem ser usados no site.
- **Eventos**: capacidade, formatos e regras (hoje tudo é tratado pelo WhatsApp).

## Depoimentos (`src/data/testimonials.ts`)

- Cinco trechos literais de avaliações públicas do Google, com nome + inicial. Confirmar que a administração aceita a exibição; nenhuma nota/estrela é mostrada.
- Informado como ainda não publicado: preço por pessoa "R$ 20–40" (estimativa do Google), "passar o bife na hora", estacionamento e horário relatados por clientes — só entram com confirmação da casa.
- Pendente: link das avaliações (`reviewsUrl`) e nome da proprietária (um cliente cita "Luiza"; só publicar com autorização).

## Marca

- Logotipo oficial (o site usa um wordmark provisório “Prosa Lourdes” e favicon próprio): enviar o arquivo vetorial.
- Imagem de compartilhamento (`public/og-image.png`): substituir por uma com foto real.
