// script.js

document.addEventListener('DOMContentLoaded', () => {
  // Highlight active link in navbar as user scrolls
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('nav a');

  window.addEventListener('scroll', () => {
    let current = '';

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (pageYOffset >= sectionTop - 50) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href').includes(current)) {
        link.classList.add('active');
      }
    });
  });

  // Real-time form validation
  const forms = document.querySelectorAll('form');
  forms.forEach(form => {
    form.addEventListener('input', (e) => {
      const input = e.target;
      if (input.type === 'email') {
        input.setCustomValidity(input.validity.typeMismatch ? 'Please enter a valid email address.' : '');
      } else if (input.type === 'tel') {
        input.setCustomValidity(input.value.length < 10 ? 'Phone number must be at least 10 digits.' : '');
      } else {
        input.setCustomValidity('');
      }
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Form submitted successfully!');
      form.reset();
    });
  });

  // Add smooth scrolling for navigation links
  document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const targetId = this.getAttribute('href').substring(1);
      const targetSection = document.getElementById(targetId);

      if (targetSection) {
        window.scrollTo({
          top: targetSection.offsetTop,
          behavior: 'smooth'
        });
      }
    });
  });

  // Add animation on scroll
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate');
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.futuristic-section, .testimonials').forEach(section => {
    observer.observe(section);
  });
});