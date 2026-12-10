/* ==========================================================================
   Site settings
   Fill these in when you have them. Leave a value empty ('') to switch that
   feature off: the site still works without any of them.

   These values are not secret. They end up in the visitor's browser, which
   is normal and expected for these services.

   The contact form's key is not here: it goes in contact.html (search for
   access_key), so the form also works in browsers without JavaScript.
   ========================================================================== */

window.SITE_CONFIG = {
  // Your email address. Shown if the contact form fails to send a request.
  // PLACEHOLDER: use the same address as in the page footers.
  contactEmail: 'hello@zaksontech.com',

  // Your Cal.com booking link (free plan), for example
  // 'https://cal.com/zaksontech/30min'. When set, "Book a call" buttons
  // appear on the contact and thank-you pages.
  calBookingUrl: '',

  // Cloudflare Web Analytics token (free, no cookies, no consent banner).
  // In Cloudflare: Analytics & Logs > Web Analytics > Add a site, then copy
  // the token from the snippet it shows you.
  cloudflareAnalyticsToken: '',
};
