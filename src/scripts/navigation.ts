const header = document.getElementById('site-header');
const toggle = document.getElementById('menu-toggle') as HTMLButtonElement | null;
const menu = document.getElementById('mobile-menu');

// Header: estado ao rolar
const onScroll = () => header?.setAttribute('data-state', window.scrollY > 24 ? 'scrolled' : 'top');
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

// Menu mobile
function setMenu(open: boolean) {
  if (!toggle || !menu || !header) return;
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  menu.hidden = !open;
  document.documentElement.style.overflow = open ? 'hidden' : '';
  if (open) header.setAttribute('data-menu', 'open');
  else header.removeAttribute('data-menu');
}
toggle?.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
menu?.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && toggle?.getAttribute('aria-expanded') === 'true') { setMenu(false); toggle.focus(); }
});
window.matchMedia('(min-width: 64rem)').addEventListener('change', (e) => e.matches && setMenu(false));

// Seção ativa
const links = document.querySelectorAll<HTMLAnchorElement>('[data-nav]');
const map: Record<string, string> = { filosofia: 'o-prosa', depoimentos: 'galeria', delivery: 'cardapio', reservas: 'onde-estamos', final: 'onde-estamos' };
const io = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (!en.isIntersecting) return;
    const id = map[en.target.id] ?? en.target.id;
    links.forEach((l) => l.setAttribute('aria-current', String(l.dataset.nav === id)));
  });
}, { rootMargin: '-45% 0px -50% 0px' });
['inicio', 'o-prosa', 'buffet', 'cardapio', 'galeria', 'filosofia', 'depoimentos', 'delivery', 'reservas', 'onde-estamos', 'final'].forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });

// Barra inferior (mobile): aparece após o hero; some no CTA final para não duplicar botões
const bar = document.querySelector<HTMLElement>('[data-bar]');
const hero = document.getElementById('inicio');
const final = document.getElementById('final');
if (bar && hero) {
  let heroOut = false, finalIn = false;
  const upd = () => bar.setAttribute('data-visible', String(heroOut && !finalIn));
  new IntersectionObserver(([e]) => { heroOut = !e.isIntersecting; upd(); }, { threshold: 0.15 }).observe(hero);
  if (final) new IntersectionObserver(([e]) => { finalIn = e.isIntersecting; upd(); }, { threshold: 0.3 }).observe(final);
}
