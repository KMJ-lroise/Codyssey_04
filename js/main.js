const select = selector => document.querySelector(selector);
const root = document.documentElement;
const menu = select('#menu');
const opener = select('#menu-open');
const theme = select('#theme-toggle');
const systemDark = matchMedia('(prefers-color-scheme: dark)');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let preference;
try { preference = localStorage.getItem('theme'); } catch { /* 저장이 차단된 환경 */ }

const renderTheme = () => {
  const dark = preference ? preference === 'dark' : systemDark.matches;
  root.dataset.theme = dark ? 'dark' : 'light';
  theme.checked = dark;
  select('#about img').src = `./images/kmj-${root.dataset.theme}.svg`;
};
renderTheme();
systemDark.addEventListener('change', renderTheme);
theme.addEventListener('change', () => {
  preference = theme.checked ? 'dark' : 'light';
  renderTheme();
  try { localStorage.setItem('theme', preference); } catch { /* 현재 탭에서만 유지 */ }
});

const renderMenu = open => {
  menu.classList.toggle('active', open);
  opener.setAttribute('aria-expanded', String(open));
  opener.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
};
const closeMenu = () => renderMenu(false);
opener.addEventListener('click', () => renderMenu(!menu.classList.contains('active')));
document.addEventListener('click', event => {
  if (!opener.contains(event.target)) closeMenu();
});
document.addEventListener('focusin', event => {
  if (!menu.contains(event.target) && event.target !== opener) closeMenu();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.classList.contains('active')) {
    closeMenu();
    opener.focus();
  }
});
matchMedia('(min-width: 768px)').addEventListener('change', closeMenu);
window.addEventListener('pageshow', () => { closeMenu(); renderTheme(); });

const updateScroll = () => {
  select('header').classList.toggle('scrolled', scrollY >= 60);
  select('#back-to-top').hidden = scrollY < 300;
};
window.addEventListener('scroll', updateScroll, { passive: true });
updateScroll();

// 앵커 이동은 기본 링크와 CSS scroll-behavior를 사용한다.
if (!reduced.matches) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(({ target, intersectionRatio }) => {
      if (intersectionRatio < .2) return;
      target.classList.remove('waiting');
      observer.unobserve(target);
    });
  }, { threshold: .2 });
  document.querySelectorAll('h2, .skill-row, #about img, #contact label').forEach(item => {
    item.classList.add('waiting');
    observer.observe(item);
  });
  const role = select('.intro p [aria-hidden]');
  const title = role.textContent;

  let index = 0;
  role.textContent = '';
  const timer = setInterval(() => {
    if (reduced.matches) index = title.length - 1;
    role.textContent = title.slice(0, ++index);
    if (index === title.length) clearInterval(timer);
  }, 65);
}
