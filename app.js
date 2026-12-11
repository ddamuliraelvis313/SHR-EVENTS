const config = window.SHR_CONFIG || {};
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuButton?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});
nav?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));
document.getElementById('year').textContent = new Date().getFullYear();

document.querySelectorAll('.filter').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('.filter').forEach(b => b.classList.remove('active'));
  button.classList.add('active');
  const category = button.dataset.filter;
  document.querySelectorAll('.gallery-grid figure').forEach(item => {
    item.hidden = category !== 'all' && item.dataset.category !== category;
  });
}));

function whatsappUrl(message) {
  const number = (config.whatsappNumber || '').replace(/\D/g, '');
  if (!number || number === '256700000000') return '';
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
const wa = document.getElementById('whatsappLink');
const generalMessage = 'Hello SHR EVENTS, I would like to enquire about your event decoration services.';
const waHref = whatsappUrl(generalMessage);
if (waHref) wa.href = waHref;
else wa.addEventListener('click', e => { e.preventDefault(); alert('Please add your official WhatsApp number in config.js first.'); });

document.getElementById('bookingForm').addEventListener('submit', async event => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  const data = Object.fromEntries(new FormData(form).entries());
  const message = [
    'SHR EVENTS — NEW BOOKING ENQUIRY',
    `Name: ${data.name}`, `Phone: ${data.phone}`, `Email: ${data.email || 'Not provided'}`,
    `Event: ${data.event}`, `Date: ${data.date}`, `Location: ${data.location}`,
    `Expected guests: ${data.guests || 'Not specified'}`, `Package: ${data.package}`,
    `Additional details: ${data.message || 'None'}`
  ].join('\n');
  const status = document.getElementById('formStatus');
  const url = whatsappUrl(message);
  if (!url) {
    status.textContent = 'Your details are ready, but the business WhatsApp number has not been configured. Please contact the website owner.';
    status.style.color = '#9a573d';
    return;
  }
  // Open WhatsApp for the customer to review and send. This is an enquiry, not a confirmed booking.
  window.open(url, '_blank', 'noopener');
  status.textContent = 'Your enquiry has been prepared in WhatsApp. Please press Send there to deliver it to SHR EVENTS.';
  status.style.color = '#47734c';
  form.reset();
});
