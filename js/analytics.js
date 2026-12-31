/* Preserve the existing Google Analytics 4 property and event names across redesigns/domains. */
if (location.protocol === 'https:' && self === top) {
  const add = src => { const s = document.createElement('script'); s.src = src; s.async = true; document.head.append(s); };

  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { dataLayer.push(arguments); };
  gtag('js', new Date());
  gtag('config', 'G-LH56ESPH73');
  add('https://www.googletagmanager.com/gtag/js?id=G-LH56ESPH73');

  window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
  // This same-origin endpoint works on the Vercel alias and connected custom domains.
  add('/_vercel/insights/script.js');

  document.addEventListener('click', e => {
    const a = e.target.closest('a'); if (!a) return;
    const h = a.getAttribute('href') || '';
    const name = h.includes('wa.me/') ? 'contact_whatsapp' : h.includes('instagram.com/') ? 'contact_instagram'
      : h.includes('linkedin.com/in/') ? 'contact_linkedin' : h.startsWith('mailto:') ? 'contact_email'
      : h.startsWith('tel:') ? 'contact_phone' : h === '#contact' ? 'contact_cta' : null;
    if (!name) return;
    const placement = h === '#contact' ? 'navigation' : 'contact_section';
    gtag('event', name, { link_url: h, placement });
    va('event', { name, data: { placement } });
  }, { passive: true });
}
