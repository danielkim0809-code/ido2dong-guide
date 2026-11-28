/**
 * 제주시 이도2동 동네 가이드 공통 스크립트 (app.js)
 * 포함 기능:
 * 1) 도전 과제: 다크 모드 전환 버튼 (localStorage 유지)
 * 2) 반응형 모바일 메뉴 열기/닫기
 * 3) 스크롤 진입 시 Tailwind CSS 기반 페이드 인 애니메이션
 */

const STORAGE_THEME_KEY = 'ido2_theme';

function syncThemeButtons() {
  const isDark = document.documentElement.classList.contains('dark');
  document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(isDark));
    const sunIcon = btn.querySelector('.icon-sun');
    const moonIcon = btn.querySelector('.icon-moon');
    const labelEl = btn.querySelector('.theme-label');

    if (sunIcon && moonIcon) {
      sunIcon.classList.toggle('hidden', !isDark);
      moonIcon.classList.toggle('hidden', isDark);
    }
    if (labelEl) {
      labelEl.textContent = isDark ? '라이트 모드' : '다크 모드';
    }
  });
}

function toggleDarkMode() {
  const html = document.documentElement;
  const nextDark = !html.classList.contains('dark');
  html.classList.toggle('dark', nextDark);
  try {
    localStorage.setItem(STORAGE_THEME_KEY, nextDark ? 'dark' : 'light');
  } catch (e) {
    // 저장소 제한 환경 예외 무시
  }
  syncThemeButtons();
}

function initMobileMenu() {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileNav = document.getElementById('mobile-nav');
  if (!menuBtn || !mobileNav) return;

  menuBtn.addEventListener('click', () => {
    const expanded = menuBtn.getAttribute('aria-expanded') === 'true';
    menuBtn.setAttribute('aria-expanded', String(!expanded));
    mobileNav.classList.toggle('hidden', expanded);
  });
}

function initScrollFadeIn() {
  const items = document.querySelectorAll('[data-reveal]');
  if (!items.length) return;

  const revealElement = (el) => {
    el.classList.remove('opacity-0', 'translate-y-6');
    el.classList.add('opacity-100', 'translate-y-0');
  };

  if (!('IntersectionObserver' in window)) {
    items.forEach(revealElement);
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          revealElement(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
  );

  items.forEach((el, index) => {
    el.style.transitionDelay = `${(index % 3) * 70}ms`;
    observer.observe(el);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  syncThemeButtons();
  document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
    btn.addEventListener('click', toggleDarkMode);
  });

  initMobileMenu();
  initScrollFadeIn();
});
