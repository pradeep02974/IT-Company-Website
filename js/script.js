// Create floating particles
        function createParticles() {
            const particlesContainer = document.getElementById('particles');
            const particleCount = window.innerWidth < 768 ? 15 : 25;
            
            for (let i = 0; i < particleCount; i++) {
                const particle = document.createElement('div');
                particle.classList.add('particle');
                
                // Random properties
                const size = Math.random() * 10 + 3;
                const posX = Math.random() * 100;
                const posY = Math.random() * 100;
                const delay = Math.random() * 20;
                const opacity = Math.random() * 0.5 + 0.3;
                const duration = Math.random() * 10 + 10;
                
                particle.style.width = `${size}px`;
                particle.style.height = `${size}px`;
                particle.style.left = `${posX}%`;
                particle.style.top = `${posY}%`;
                particle.style.opacity = opacity;
                particle.style.animationDelay = `${delay}s`;
                particle.style.animationDuration = `${duration}s`;
                
                particlesContainer.appendChild(particle);
            }
        }
        
        // Animate elements on scroll
        function animateOnScroll() {
            const elements = document.querySelectorAll('.animated-element');
            const windowHeight = window.innerHeight;
            
            elements.forEach((element, index) => {
                const elementPosition = element.getBoundingClientRect().top;
                const screenPosition = windowHeight / 1.3;
                
                if (elementPosition < screenPosition) {
                    element.style.animation = `fadeInUp 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) ${index * 0.15}s both`;
                }
            });
        }
        
        // Make model interactive
        function makeModelInteractive() {
            const model = document.querySelector('.floating-model');
            const container = document.querySelector('.model-container');
            
            if (!container) return;
            
            let isHovering = false;
            
            container.addEventListener('mousemove', (e) => {
                if (window.innerWidth < 768) return;
                
                const containerRect = container.getBoundingClientRect();
                const x = e.clientX - containerRect.left;
                const y = e.clientY - containerRect.top;
                
                const centerX = containerRect.width / 2;
                const centerY = containerRect.height / 2;
                
                const xAxis = (centerX - x) / 20;
                const yAxis = (centerY - y) / 20;
                
                model.style.transform = `rotateX(${-yAxis}deg) rotateY(${xAxis}deg)`;
                isHovering = true;
            });
            
            container.addEventListener('mouseleave', () => {
                isHovering = false;
                model.style.transition = 'transform 0.8s cubic-bezier(0.2, 0.8, 0.2, 1)';
                model.style.transform = 'rotateX(-10deg) rotateY(15deg)';
                
                setTimeout(() => {
                    model.style.transition = 'none';
                }, 800);
            });
            
            // Add slight continuous movement when not hovering
            let lastTime = 0;
            function subtleFloat(time) {
                if (!isHovering) {
                    if (!lastTime) lastTime = time;
                    const delta = (time - lastTime) / 1000;
                    lastTime = time;
                    
                    const floatX = Math.sin(time * 0.001) * 2;
                    const floatY = Math.cos(time * 0.0015) * 3;
                    
                    model.style.transform = `rotateX(${-10 + floatY}deg) rotateY(${15 + floatX}deg)`;
                }
                requestAnimationFrame(subtleFloat);
            }
            requestAnimationFrame(subtleFloat);
        }
        
        // Initialize everything
        document.addEventListener('DOMContentLoaded', () => {
            createParticles();
            makeModelInteractive();
            window.addEventListener('scroll', animateOnScroll);
            animateOnScroll(); // Run once on load
        });
/// hero-section
// Counter animation with percentage support
function animateCounter(elementId, target, duration = 2000, addPercentage = false) {
    const element = document.getElementById(elementId);
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            clearInterval(timer);
            current = target;
        }
        // Add percentage if needed, otherwise use regular formatting
        element.textContent = addPercentage 
            ? Math.floor(current) + '%' 
            : Math.floor(current).toLocaleString();
    }, 16);
}

// Start counters when hero section is in view
const observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
        animateCounter('institutions-count', 8);
        animateCounter('educators-count', 2100);
        animateCounter('learners-count', 96, 2000, true); // Add percentage for this counter
        observer.unobserve(entries[0].target);
    }
}, { threshold: 0.5 });

observer.observe(document.querySelector('.hero'));

// Floating elements animation (unchanged)
const floatingElements = document.querySelectorAll('.floating-element');

floatingElements.forEach((el, index) => {
    // Randomize initial position slightly
    const x = parseInt(el.style.left || '0');
    const y = parseInt(el.style.top || '0');
    
    el.style.left = `${x + (Math.random() * 20 - 10)}px`;
    el.style.top = `${y + (Math.random() * 20 - 10)}px`;
    
    // Animate with different speeds
    const duration = 15000 + (Math.random() * 10000);
    const delay = index * 2000;
    
    el.style.animation = `float ${duration}ms ease-in-out ${delay}ms infinite alternate`;
});
///percentage add
  