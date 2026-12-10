/* ==========================================================================
   Scripts used on every page
   1. Mobile menu
   2. Year in the footer
   3. "Book a call" buttons (Cal.com)
   4. Visitor analytics (Cloudflare)
   Settings come from js/config.js, which loads first.
   ========================================================================== */

const settings = window.SITE_CONFIG || {};

// 1. Mobile menu: the "Menu" button opens and closes the links on small screens.
const menuButton = document.querySelector('.nav__toggle');
const mobileMenu = document.getElementById('mobile-menu');

function setMenuOpen(isOpen) {
  menuButton.setAttribute('aria-expanded', String(isOpen));
  mobileMenu.hidden = !isOpen;
}

if (menuButton && mobileMenu) {
  menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    setMenuOpen(!isOpen);
  });

  // Close the menu with the Escape key, or when clicking anywhere else.
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !mobileMenu.hidden) {
      setMenuOpen(false);
      menuButton.focus();
    }
  });

  document.addEventListener('click', (event) => {
    const clickedInside = mobileMenu.contains(event.target) || menuButton.contains(event.target);
    if (!clickedInside) {
      setMenuOpen(false);
    }
  });
}

// 2. Keep the copyright year up to date.
document.querySelectorAll('[data-year]').forEach((element) => {
  element.textContent = new Date().getFullYear();
});

// 3. "Book a call" buttons stay hidden until a Cal.com link is set in js/config.js.
if (settings.calBookingUrl) {
  document.querySelectorAll('[data-booking-link]').forEach((link) => {
    link.href = settings.calBookingUrl;
  });
  document.querySelectorAll('[data-booking]').forEach((element) => {
    element.hidden = false;
  });
}

// 4. Cloudflare Web Analytics: only loads on the live site, and only when a token is set.
if (settings.cloudflareAnalyticsToken && window.location.protocol === 'https:') {
  const beacon = document.createElement('script');
  beacon.defer = true;
  beacon.src = 'https://static.cloudflareinsights.com/beacon.min.js';
  beacon.setAttribute('data-cf-beacon', JSON.stringify({ token: settings.cloudflareAnalyticsToken }));
  document.head.appendChild(beacon);
}
