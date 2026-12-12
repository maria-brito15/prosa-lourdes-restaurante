# Prosa Lourdes — website

Site institucional estático do restaurante **Prosa Lourdes** (Rua São Paulo, 1966, Lourdes, Belo Horizonte).
Astro 7 · TypeScript · Tailwind CSS 4 · Motion · Lucide · Playwright · Netlify.

## Rodar

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # gera dist/
npm run preview
npm run check      # astro check (TypeScript)
npm run test:e2e   # build + servidor estático + Playwright (axe, links, responsividade, SEO)
```

Requer Node ≥ 22.12. Na primeira vez dos testes: `npx playwright install chromium`.

## Alterar conteúdo

| O quê | Onde |
|---|---|
| Endereço, WhatsApp, iFood, Linktree, horários, preços, Instagram, avaliações, mensagens do WhatsApp | `src/config/business.ts` |
| Preparações, categorias, cardápio do dia | `src/data/menu.ts` |
| Galeria (dentro da seção Cardápio) | `src/data/gallery.ts` |
| Depoimentos | `src/data/testimonials.ts` |
| Equipe | `src/data/team.ts` |
| Imagens fixas (hero, ambiente, buffet…) | `src/data/images.ts` |

**Fotos:** salve o arquivo em `src/assets/images/` com o nome indicado; o placeholder da marca é substituído automaticamente e o build gera AVIF/WebP responsivos. Lista completa em `PENDENCIAS_CONTEUDO.md`.

Campos vazios/`null` fazem o site omitir a informação — nunca exibir dado inventado.

## Publicar no Netlify

`netlify.toml` já define build (`npm run build`), publish (`dist`), Node 24, headers de segurança e cache.
Conecte o repositório e (opcional) defina `SITE_URL` com o domínio final; sem ele, canonical, Open Graph absoluto e sitemap são omitidos em vez de usar um endereço inventado (o Netlify também fornece `URL` no build).

## Estrutura

```
src/
  config/business.ts   data/*.ts   types/   utils/
  components/{layout,sections,ui}
  layouts/BaseLayout.astro   pages/index.astro
  scripts/{navigation,gallery,animations}.ts
  styles/{tokens,global,animations}.css
```

Animações usam `motion` e respeitam `prefers-reduced-motion`. O site funciona sem JavaScript (conteúdo visível; só as animações e a galeria interativa dependem dele).
