const menuButton = document.querySelector('.menu-button');
const nav = document.getElementById('site-nav');
if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
  });
  nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  }));
}

const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('visible'));
}

const checklistText = `Owens Excavation estimate checklist
- Property area / nearest cross street:
- Job type:
- Rough size (length x width x depth):
- Water source and where it should go:
- Truck/trailer access and gate width:
- Deadline / concrete date / builder schedule:
- Photos attached: yes/no`;

const copyButton = document.getElementById('copy-checklist');
const copyStatus = document.getElementById('copy-status');
if (copyButton) {
  copyButton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(checklistText);
      if (copyStatus) copyStatus.textContent = 'Checklist copied — paste it into your email or text and fill in the blanks.';
    } catch (error) {
      if (copyStatus) copyStatus.textContent = 'Copy did not work on this browser — use the estimate form and the email will be pre-filled.';
    }
  });
}

const form = document.getElementById('estimate-form');
if (form) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const subject = encodeURIComponent('Owens Excavation site visit request');
    const body = encodeURIComponent(`Name: ${data.get('name') || ''}
Property area: ${data.get('area') || ''}
Job type: ${data.get('job') || ''}
Rough size: ${data.get('size') || ''}
Access & water notes: ${data.get('notes') || ''}
Photos attached: yes/no`);
    window.location.href = `mailto:owensmicheal611@gmail.com?subject=${subject}&body=${body}`;
  });
}
