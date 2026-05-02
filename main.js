function toggleService(el) {
  const items = document.querySelectorAll('.service-item');
  items.forEach(item => {
    if (item !== el) item.classList.remove('active');
  });
  el.classList.toggle('active');
}

function toggleFaq(el) {
  const item = el.closest('.faq-item');
  const allItems = document.querySelectorAll('.faq-item');
  allItems.forEach(i => {
    if (i !== item) i.classList.remove('open');
  });
  item.classList.toggle('open');
  const icon = el.querySelector('.faq-icon');
  document.querySelectorAll('.faq-icon').forEach(ic => { ic.textContent = '⌄'; });
  if (item.classList.contains('open')) icon.textContent = '⌃';
}

document.getElementById('hamburger').addEventListener('click', () => {
  document.querySelector('.nav-links').classList.toggle('open');
});

// Init FAQ icons
document.querySelectorAll('.faq-item').forEach(item => {
  const icon = item.querySelector('.faq-icon');
  icon.textContent = item.classList.contains('open') ? '⌃' : '⌄';
});
