function toggleMenu() {
  const hamburger = document.querySelector('.hamburger');
  const navBar = document.getElementById('navBar');
  const isExpanded = hamburger.getAttribute('aria-expanded') === 'true';

  hamburger.setAttribute('aria-expanded', !isExpanded);
  navBar.classList.toggle('active');
  document.body.style.overflow = !isExpanded ? 'hidden' : 'auto';
}

window.addEventListener('click', function (e) {
  const navBar = document.getElementById('navBar');
  const hamburger = document.querySelector('.hamburger');

  if (!navBar.contains(e.target) && !hamburger.contains(e.target)) {
    navBar.classList.remove('active');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = 'auto';
  }
});

document.addEventListener('DOMContentLoaded', function() {
    const words = ["Technology", "Innovation", "Web Solutions", "Mobile Apps", "EdTech"];
    const typingElement = document.querySelector('.typing-text');
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let isEnd = false;

    function type() {
        const currentWord = words[wordIndex];
        
        if (isDeleting) {
            typingElement.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typingElement.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
        }

        if (!isDeleting && charIndex === currentWord.length) {
            isEnd = true;
            isDeleting = true;
            setTimeout(type, 1500);
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            setTimeout(type, 500);
        } else {
            const speed = isDeleting ? 100 : 150;
            setTimeout(type, speed);
        }
    }

    setTimeout(type, 1000);
});
//SERVICES SECTION/
function scrollToTop() {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    }

    // Show/hide button on scroll
    window.addEventListener('scroll', () => {
      const scrollBtn = document.querySelector('.scroll-to-top');
      if (window.scrollY > 200) {
        scrollBtn.classList.add('show');
      } else {
        scrollBtn.classList.remove('show');
      }
    });