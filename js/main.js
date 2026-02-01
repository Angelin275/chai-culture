// Coming Soon pulse effect
const comingSoon = document.querySelector('.coming-soon');

if (comingSoon) {
  setInterval(() => {
    comingSoon.style.opacity = comingSoon.style.opacity === '0.6' ? '1' : '0.6';
  }, 800);
}

// Product hover highlight
const products = document.querySelectorAll('.product-card');

products.forEach(card => {
  card.addEventListener('mouseenter', () => {
    card.style.transform = 'scale(1.05)';
    card.style.boxShadow = '0 10px 30px rgba(212,175,55,0.4)';
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = 'scale(1)';
    card.style.boxShadow = 'none';
  });
});
// Contact form fake submit handler
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

if (contactForm) {
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();
    formStatus.textContent = "Thank you! Your message has been sent ☕";
    contactForm.reset();
  });
}