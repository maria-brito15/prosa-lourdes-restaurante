# Prosa Lourdes Restaurante

**Português** · [English](README.en.md)

One-page estática, mobile first, para um restaurante de comida caseira mineira em Lourdes, Belo Horizonte. Foi construída com Astro 7, TypeScript strict e Tailwind CSS 4, com integração de iFood, WhatsApp e Google Maps e deploy no Netlify.

![Astro](https://img.shields.io/badge/Astro-7-BC52EE?logo=astro&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Playwright](https://img.shields.io/badge/tests-Playwright_+_axe--core-2EAD33?logo=playwright&logoColor=white)
![Node](https://img.shields.io/badge/node-%E2%89%A522.12-339933?logo=nodedotjs&logoColor=white)

**Demo:** https://prosalourdesrestaurante.netlify.app/

## Sumário

- [Funcionalidades](#funcionalidades)
- [Tecnologias](#tecnologias)
- [Como executar](#como-executar)
- [Estrutura do projeto](#estrutura-do-projeto)
- [Decisões de implementação](#decisões-de-implementação)
- [Imagens](#imagens)
- [SEO e metadados](#seo-e-metadados)
- [Acessibilidade e performance](#acessibilidade-e-performance)
- [Testes](#testes)
- [Deploy](#deploy)

## Funcionalidades

- Cardápio por categorias e galeria com filtro e lightbox
- Pedidos pelo iFood e reservas pelo WhatsApp
- Mapa, endereço e horários de funcionamento
- Depoimentos de avaliações públicas
- Barra de atalhos no celular

## Tecnologias

| Camada | Escolha |
|---|---|
| Framework | [Astro 7](https://astro.build/), `output: 'static'`, sem framework de UI no cliente |
| Linguagem | TypeScript (`strict`), validado com `astro check` |
| Estilos | Tailwind CSS 4 via `@tailwindcss/vite` e design tokens em CSS custom properties (`tokens.css`) |
| Tipografia | Fraunces e DM Sans via `@fontsource-variable`, servidas pelo próprio site |
| Interação | [Motion](https://motion.dev/) (revelação por palavra, filtros e lightbox) e scripts TypeScript mínimos |
| Ícones | `@lucide/astro`, SVG inline renderizado no build |
| Imagens | `astro:assets` (`<Picture>`, AVIF/WebP responsivo) com placeholder gráfico por slot |
| SEO | `@astrojs/sitemap`, `robots.txt` gerado, JSON-LD `Restaurant` |
| Testes | Playwright (e2e) e `@axe-core/playwright` (WCAG A/AA) |
| Hospedagem | Netlify, com headers de segurança e de cache em `netlify.toml` |

## Como executar

```bash
git clone https://github.com/maria-brito15/prosa-lourdes-restaurante.git
cd prosa-lourdes-restaurante
npm install          # Node ≥ 22.12
npm run dev          # http://localhost:4321
npm run check        # astro check (tipos + diagnósticos)
npm run build        # gera dist/
npm run preview      # serve dist/
npm run test:e2e     # build + Playwright + axe
```

Na primeira execução dos testes: `npx playwright install chromium`.

## Estrutura do projeto

```
src/
├── config/business.ts       # fonte única: endereço, horários, WhatsApp, iFood, Linktree, mensagens
│                            #   + derivados: fullAddress, mapsLink, mapsEmbed, whatsappUrl(), telUrl
├── data/
│   ├── menu.ts              #   categorias, preparações e cardápio do dia (null = aviso genérico)
│   ├── gallery.ts           #   galeria filtrável (pratos, buffet, saladas, ambiente, equipe)
│   ├── images.ts            #   slots de imagem → arquivo + alt + rótulo do placeholder
│   ├── testimonials.ts      #   trechos literais de avaliações públicas
│   └── team.ts
├── types/business.ts        # contratos (Business, MenuItem, GalleryItem, Testimonial, …)
├── utils/images.ts          # findImage(): import.meta.glob sobre src/assets/images
├── components/
│   ├── layout/              # Header, Footer, MobileBar
│   ├── sections/            # Hero, About, Delivery, Reservations, Menu (+ Gallery), Philosophy,
│   │                        #   Testimonials, Location, FinalCta, Marquee
│   └── ui/                  # Photo (foto ou placeholder), Logo
├── layouts/BaseLayout.astro # <head>, Open Graph, JSON-LD
├── scripts/                 # navigation.ts, gallery.ts, animations.ts
└── styles/                  # tokens.css, global.css, animations.css
tests/                       # site.spec.ts, seo.spec.ts, serve.mjs (servidor estático do dist/)
```

Todo dado do negócio vem de `config/` e `data/`. As seções não guardam endereço, horário nem link escritos à mão, e os links de mapa, telefone e WhatsApp são derivados no próprio `business.ts`.

## Decisões de implementação

- **Zero JS de framework no cliente.** O conteúdo é todo renderizado no build e continua legível sem JavaScript. O script enviado cobre menu mobile, scroll-spy, barra inferior contextual, galeria e animações, e respeita `prefers-reduced-motion`.
- **Campos nulos são omitidos.** Preço, cardápio do dia e horários `null` fazem a seção mostrar um aviso neutro ou ocultar a informação, e nunca um valor inventado. Um teste verifica que não há preços no HTML.
- **Placeholder por slot.** `<Photo>` procura o arquivo via `import.meta.glob`. Se ele não existir, renderiza um placeholder ilustrado com o tom da marca e um `aria-label` descritivo. Adicionar a foto troca o placeholder sem editar componentes.
- **Galeria acessível.** Filtros são `<button aria-pressed>` com transições do Motion. O lightbox usa `<dialog>` nativo, com setas, ESC, bloqueio de rolagem e devolução do foco a quem o abriu.
- **Barra inferior contextual no celular.** Ela aparece depois do hero e some na seção final, com dois `IntersectionObserver` em vez de escutar `scroll`.
- **Mapa sem API key.** Google Maps via `iframe` com `loading="lazy"` e link de rotas montado a partir do endereço.
- **Revelação tipográfica.** Títulos com `data-split` são divididos em palavras no cliente e animados em sequência. Sem JS, o texto permanece íntegro.

## Imagens

As fotografias do restaurante não são versionadas (veja `.gitignore`). Sem elas, o build usa os placeholders da marca. Com elas em `src/assets/images/`, o `astro:assets` gera AVIF/WebP em 480–1800 px com `width`/`height` explícitos. O banner Open Graph (`public/og-image.png`, 1200×630) é renderizado com as fontes do site.

## SEO e metadados

- `<title>`, `description`, canonical e `robots`
- Open Graph e Twitter Card, com dimensões e `alt` do `og:image`
- JSON-LD `Restaurant`/`LocalBusiness` com `servesCuisine`, `telephone`, `PostalAddress`, `hasMap`, `acceptsReservations`, `paymentAccepted`, `openingHoursSpecification` (gerado a partir dos horários configurados) e `OrderAction` com `EntryPoint` apontando para o iFood
- `sitemap-index.xml` via `@astrojs/sitemap` e `robots.txt` gerado em `src/pages/robots.txt.ts`

O domínio vem de `SITE_URL` ou da variável `URL` do Netlify. Sem domínio, canonical, OG absoluto e sitemap são omitidos em vez de apontar para um endereço inventado.

## Acessibilidade e performance

- HTML semântico, um único `h1`, `aria-labelledby` por seção e link "Ir para o conteúdo"
- Contraste AA verificado com axe, alvos de toque de pelo menos 44 px e avaliações com `role="img"` e `aria-label` ("5 de 5 estrelas")
- Fontes self-hosted, CSS crítico inline (`inlineStylesheets: 'auto'`) e HTML comprimido
- `/_astro/*` servido com `Cache-Control: immutable`, mais headers `nosniff`, `X-Frame-Options`, `Referrer-Policy` e `Permissions-Policy`

## Testes

`npm run test:e2e` gera o build e roda os testes contra o `dist/`, servido por `tests/serve.mjs`:

| Suite | Cobertura |
|---|---|
| `site.spec.ts` | sem erros de console; sem overflow horizontal em vários viewports; axe WCAG A/AA; links comerciais (iFood, WhatsApp, Linktree, Maps); sem preços inventados, horários do perfil e estrelas só nos depoimentos; menu mobile; barra inferior após o hero; filtro da galeria; lightbox (abrir, navegar, ESC) |
| `seo.spec.ts` | metadados, Open Graph e dados estruturados |

## Deploy

Netlify, com build `npm run build`, pasta `dist/` e Node 24 (veja `netlify.toml`). O site é 100% estático, sem funções nem fallback SPA.

---

Desenvolvido por [Maria Brito](https://dudabrito.netlify.app/)

Quer apoiar quem desenvolveu este site? [Me paga um café no Ko-fi](https://ko-fi.com/dudapbrt) ☕ A doação vai para quem fez o site, não para o restaurante.
