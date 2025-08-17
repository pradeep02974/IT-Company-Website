document.addEventListener('DOMContentLoaded', function() {
  // Animate when in view
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting) {
        entry.target.classList.add('active');
        
        // Animate numbers
        if(entry.target.classList.contains('years-stat')) {
          animateNumber(entry.target.querySelector('.stat-number'), 8);
        }
        if(entry.target.classList.contains('years-stat1')) {
          animateNumber(entry.target.querySelector('.stat-number1'), 8);
        }
        if(entry.target.classList.contains('projects-stat')) {
          animateNumber(entry.target.querySelector('.stat-number'), 2100);
          createConfetti(entry.target.querySelector('.confetti'));
        }
      }
    });
  }, {threshold: 0.5});

  document.querySelectorAll('.impact-card').forEach(card => {
    observer.observe(card);
  });

  function animateNumber(element, target) {
    let current = 0;
    const increment = target / 50;
    const timer = setInterval(() => {
      current += increment;
      if(current >= target) {
        clearInterval(timer);
        element.textContent = target;
      } else {
        element.textContent = Math.floor(current);
      }
    }, 20);
  }

  function createConfetti(container) {
    const colors = ['#3498db', '#e74c3c', '#2ecc71', '#f1c40f', '#9b59b6'];
    for(let i=0; i<50; i++) {
      const confetti = document.createElement('div');
      confetti.style.position = 'absolute';
      confetti.style.width = '8px';
      confetti.style.height = '8px';
      confetti.style.backgroundColor = colors[Math.floor(Math.random()*colors.length)];
      confetti.style.borderRadius = '50%';
      confetti.style.left = Math.random()*100 + '%';
      confetti.style.top = Math.random()*100 + '%';
      confetti.style.opacity = '0';
      confetti.style.transform = `rotate(${Math.random()*360}deg)`;
      confetti.style.animation = `float 2s ease-out ${Math.random()*1}s forwards`;
      container.appendChild(confetti);
    }
  }
});
/// cmp-experiences
document.addEventListener('DOMContentLoaded', function() {
  // Activate animations when in view
  const customerStat = document.querySelector('.customers-stat');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting) {
        entry.target.classList.add('active');
        
        // Animate percentage counter
        if(entry.target.classList.contains('customers-stat')) {
          animatePercentage();
          animateStars();
        }
      }
    });
  }, {threshold: 0.5});

  if(customerStat) {
    observer.observe(customerStat);
  }

  function animatePercentage() {
    const percentageElement = document.querySelector('.percentage');
    const circleFill = document.querySelector('.circle-fill');
    let current = 0;
    const target = 96;
    const duration = 1500;
    const increment = target / (duration / 16);
    
    const animate = () => {
      current += increment;
      if(current >= target) {
        percentageElement.textContent = target + '%';
        circleFill.setAttribute('stroke-dasharray', '100, 100');
      } else {
        percentageElement.textContent = Math.floor(current) + '%';
        circleFill.setAttribute('stroke-dasharray', current + ', 100');
        requestAnimationFrame(animate);
      }
    };
    
    animate();
  }

  function animateStars() {
    const stars = document.querySelectorAll('.stars-filled');
    stars.forEach((star, index) => {
      setTimeout(() => {
        star.style.transform = 'scale(1.3)';
        setTimeout(() => {
          star.style.transform = 'scale(1)';
        }, 300);
      }, index * 200);
    });
  }
});
/// reason for choose cmp
// Scroll-based animation for reason cards
    const cards = document.querySelectorAll('.reason-card');

    function checkVisibility() {
      cards.forEach(card => {
        const rect = card.getBoundingClientRect();
        if (rect.top >= 0 && rect.top <= window.innerHeight * 0.8) {
          card.classList.add('visible');
        }
      });
    }

    // Click event for color change
    cards.forEach(card => {
      card.addEventListener('click', () => {
        // Remove active class from all cards
        cards.forEach(c => c.classList.remove('active'));
        // Add active class to clicked card
        card.classList.add('active');
      });
    });

    // Contact button click interaction
    const contactButton = document.querySelector('.contact-button');
    contactButton.addEventListener('click', () => {
      //alert('Contact us at: info@company.com'); // Replace with actual contact action
    });

    // Run on scroll and initial load
    window.addEventListener('scroll', checkVisibility);
    window.addEventListener('load', checkVisibility);