document.addEventListener('DOMContentLoaded', function() {
    const envelopeIcon = document.querySelector('.fa-envelope');
    
    if (envelopeIcon) {
        // Add hover effects
        envelopeIcon.addEventListener('mouseenter', function() {
            // Bounce animation
            this.style.animation = 'envelopeBounce 0.5s ease';
            
            // Add temporary class for color change
            this.classList.add('envelope-hover');
            
            // Reset animation after it completes
            setTimeout(() => {
                this.style.animation = '';
            }, 500);
        });
        
        envelopeIcon.addEventListener('mouseleave', function() {
            // Remove hover class
            this.classList.remove('envelope-hover');
        });
        
        // Add click effect (for when users interact)
        envelopeIcon.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Fly out animation
            this.style.transform = 'translateY(-20px)';
            this.style.opacity = '0';
            
            // Reset after animation
            setTimeout(() => {
                this.style.transform = '';
                this.style.opacity = '1';
                
                // Create "mail sent" effect
                createMailSentEffect(this);
            }, 300);
        });
        
        // Add permanent subtle pulse animation
        setInterval(() => {
            if (!envelopeIcon.classList.contains('envelope-hover')) {
                envelopeIcon.style.transform = 'translateY(0)';
                setTimeout(() => {
                    if (envelopeIcon) {
                        envelopeIcon.style.transform = 'translateY(-3px)';
                    }
                }, 1500);
            }
        }, 3000);
    }
    
    function createMailSentEffect(icon) {
        // Create flying letter effect
        const container = icon.parentElement;
        const letter = document.createElement('div');
        letter.innerHTML = '<i class="fas fa-paper-plane"></i>';
        letter.style.position = 'absolute';
        letter.style.left = '50%';
        letter.style.top = '50%';
        letter.style.color = '#3498db';
        letter.style.transform = 'translate(-50%, -50%)';
        letter.style.opacity = '0';
        letter.style.transition = 'all 0.8s ease-out';
        letter.style.zIndex = '10';
        letter.style.fontSize = '1.5rem';
        
        container.appendChild(letter);
        
        // Animate letter
        setTimeout(() => {
            letter.style.opacity = '1';
            letter.style.transform = 'translate(-50%, -100px) rotate(20deg)';
        }, 10);
        
        // Remove letter after animation
        setTimeout(() => {
            letter.remove();
        }, 1000);
    }
});

// Add the CSS animation
const style = document.createElement('style');
style.textContent = `
    @keyframes envelopeBounce {
        0%, 100% { transform: translateY(0) rotate(0deg); }
        25% { transform: translateY(-5px) rotate(-5deg); }
        50% { transform: translateY(0) rotate(0deg); }
        75% { transform: translateY(-3px) rotate(5deg); }
    }
    
    .fa-envelope {
        transition: all 0.3s ease, color 0.2s linear;
    }
    
    .envelope-hover {
        color: #e74c3c !important;
        text-shadow: 0 2px 5px rgba(231, 76, 60, 0.3);
    }
    
    .fa-paper-plane {
        transition: all 0.5s ease;
    }
`;
document.head.appendChild(style);