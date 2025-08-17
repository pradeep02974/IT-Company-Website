///why choose dm
function animateOnScroll() {
      const el = document.getElementById("chooseUsBox");
      const elTop = el.getBoundingClientRect().top;
      const winHeight = window.innerHeight;

      if (elTop < winHeight - 100) {
        el.classList.add("visible");
      }
    }

    window.addEventListener("scroll", animateOnScroll);
    window.addEventListener("load", animateOnScroll);
// digital marketing process
const cards = document.querySelectorAll('.step-card');
    const revealOnScroll = () => {
      cards.forEach(card => {
        const top = card.getBoundingClientRect().top;
        if (top < window.innerHeight - 50) {
          card.classList.add('visible');
        }
      });
    };
    window.addEventListener('scroll', revealOnScroll);
    window.addEventListener('load', revealOnScroll);
// --- Contact Us Form with Captcha and WhatsApp Integration ---

// Generate Captcha
function generateCaptcha() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789"; // Removed confusing characters
  let captcha = "";
  for (let i = 0; i < 6; i++) {
    captcha += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  document.getElementById("captchaCode").textContent = captcha;
}

// On page load, generate captcha
window.onload = generateCaptcha;

// Regenerate captcha on click
document.getElementById("captchaCode").addEventListener("click", generateCaptcha);

// Handle form submission
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();

  // Get form values
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const subject = document.getElementById("subject").value.trim();
  const message = document.getElementById("message").value.trim();
  const userCaptcha = document.getElementById("captchaInput").value.trim().toUpperCase();
  const generatedCaptcha = document.getElementById("captchaCode").textContent.trim().toUpperCase();

  // Basic validation
  if (!name || !email || !phone || !subject || !message) {
    alert("Please fill in all fields.");
    return;
  }

  // Captcha match check (case-insensitive)
  if (userCaptcha !== generatedCaptcha) {
    alert("Captcha does not match. Please try again.");
    generateCaptcha(); // Regenerate captcha
    return;
  }

  // Create WhatsApp message
  const whatsappMsg = `Hi, I am ${name}%0AEmail: ${email}%0APhone: ${phone}%0ASubject: ${subject}%0AMessage: ${message}`;
  const whatsappURL = `https://wa.me/918005677079?text=${whatsappMsg}`;

  // Open WhatsApp in new tab
  window.open(whatsappURL, "_blank");

  // Optionally clear form and regenerate captcha
  document.getElementById("contactForm").reset();
  generateCaptcha();
});

    
/// hero bar
// Modal video playback logic
document.addEventListener("DOMContentLoaded", function () {
  var videoSrc;
  const videoModal = document.getElementById("videoModal");
  const video = document.getElementById("video");

  // Set the video source on open
  document.querySelectorAll('.btn-play').forEach(btn => {
    btn.addEventListener('click', function () {
      videoSrc = this.getAttribute("data-src");
    });
  });

  // When the modal is shown
  videoModal.addEventListener("shown.bs.modal", function () {
    video.setAttribute("src", videoSrc + "?autoplay=1&modestbranding=1&showinfo=0");
  });

  // Stop video when modal is closed
  videoModal.addEventListener("hide.bs.modal", function () {
    video.setAttribute("src", "");
  });
});
