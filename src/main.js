// Scroll-on-view animation
const revealElements = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.2
  }
);

revealElements.forEach(el => observer.observe(el));

// WhatsApp conversion tracking
document.querySelectorAll('.whatsapp-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    if (window.gtag) {
      gtag('event', 'whatsapp_click', {
        event_category: 'engagement',
        event_label: 'WhatsApp Contact'
      });
    }
  });
});

//Whatsapp click tracker
function trackWhatsApp() {
  if (window.gtag) {
    gtag('event', 'whatsapp_click', {
      event_category: 'conversion',
      event_label: 'WhatsApp Contact'
    });
  }
}

//contact form
const form = document.getElementById("contactForm");
const status = document.getElementById("formStatus");


//emailjs.init("uQyG8trVjJPAjEvqD");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  emailjs.sendForm(
    "service_xjiwbcg",
    "template_hhsxls6",
    this
  ).then(() => {
    status.textContent = "Message sent successfully ✅";
    form.reset();
  }).catch(() => {
    status.textContent = "Failed to send message ❌";
  });
});

//Loader Code
window.addEventListener("load", () => {
  const loader = document.getElementById("loader");

  setTimeout(() => {
    loader.classList.add("hide");
  }, 800); // small delay for premium feel
});