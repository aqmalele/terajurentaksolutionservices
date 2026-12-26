document.addEventListener('DOMContentLoaded', () => {
  // Mobile menu toggle
  const menu = document.querySelector('.menu');
  const links = document.querySelector('.navlinks');

  if (menu && links) {
    menu.addEventListener('click', () => {
      const open = links.classList.toggle('open');
      menu.setAttribute('aria-expanded', String(open));
    });
  }

  // Contact form mailto handler
  const form = document.querySelector('#enquiry-form');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!form.reportValidity()) return;

      const d = new FormData(form);
      const subject = encodeURIComponent('Website Enquiry - ' + d.get('service'));
      const body = encodeURIComponent(
        'Name: ' + d.get('name') +
        '\nCompany: ' + (d.get('company') || 'Not provided') +
        '\nEmail: ' + d.get('email') +
        '\nPhone: ' + (d.get('phone') || 'Not provided') +
        '\nService: ' + d.get('service') +
        '\nProject location: ' + (d.get('location') || 'Not provided') +
        '\n\nEnquiry:\n' + d.get('message')
      );

      window.location.href =
        'mailto:terajurentaksolutionservices@gmail.com?subject=' + subject + '&body=' + body;
    });
  }
});