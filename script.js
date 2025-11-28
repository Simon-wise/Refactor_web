// Small script to toggle mobile navigation and handle contact form submission
document.addEventListener('DOMContentLoaded', function () {
  // Handle multiple nav toggles (one per header)
  const toggles = document.querySelectorAll('.nav-toggle');
  toggles.forEach((toggle) => {
    // find the nearest header and nav for this toggle
    const header = toggle.closest('.site-header') || document;
    const nav = header.querySelector('.main-nav');
    if (!nav) return;
    toggle.addEventListener('click', () => {
      const open = nav.getAttribute('data-open') === 'true';
      nav.setAttribute('data-open', String(!open));
      toggle.setAttribute('aria-expanded', String(!open));
    });
  });

  // contact form (if present)
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const msg = document.getElementById('formMsg');
      msg.textContent = 'Sending...';
      const data = new FormData(form);
      const plain = Object.fromEntries(data.entries());
      try {
        // Default behavior: attempt JSON POST to form.action
        const res = await fetch(form.action || '/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(plain)
        });
        if (res.ok) {
          msg.textContent = 'Message sent — thank you!';
          form.reset();
        } else {
          const text = await res.text();
          msg.textContent = 'Error sending message: ' + (text || res.statusText);
        }
      } catch (err) {
        msg.textContent = 'Network error — please try again later.';
        console.error(err);
      }
    });
  }
});
