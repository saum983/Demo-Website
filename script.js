
document.addEventListener("DOMContentLoaded", function () {
  const video = document.getElementById('mainVideo');
  const playIcon = document.getElementById('playIcon');

  let justClickedPlayIcon = false;

  playIcon.addEventListener('click', function (e) {
    e.stopPropagation();
    justClickedPlayIcon = true;
    video.play();
  });

  video.addEventListener('click', function () {
    if (justClickedPlayIcon) {
      justClickedPlayIcon = false;
      return;
    }

    if (!video.paused) {
      video.pause();
    }
  });

  video.addEventListener('play', () => {
    playIcon.classList.add('hidden');
  });

  video.addEventListener('pause', () => {
    playIcon.classList.remove('hidden');
  });

 const form = document.getElementById('newsletterForm');
  const emailInput = document.getElementById('emailInput');
  const message = document.getElementById('formMessage');

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const email = emailInput.value.trim();

    if (!validateEmail(email)) {
      showMessage("Please enter a valid email address.", false);
      return;
    }

    showMessage("Subscribed successfully!", true);
    emailInput.value = '';
  });

  function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  }

  function showMessage(text, success) {
    message.textContent = text;
    message.style.color = success ? "green" : "red";
    message.style.opacity = 1;


    setTimeout(() => {
      message.style.opacity = 0;
    }, 3000);
  }

  let currentSlide = 0;
  const slides = document.querySelectorAll(".testimonial");
  const dots = document.querySelectorAll(".dot");

  function showSlide(index) {
    slides.forEach((slide, i) => {
      slide.classList.toggle("active", i === index);
      dots[i].classList.toggle("active", i === index);
    });
    currentSlide = index;
  }

  function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
  }

  let slideInterval = setInterval(nextSlide, 5000);

  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      showSlide(index);
      clearInterval(slideInterval);
      slideInterval = setInterval(nextSlide, 5000); 
    });
  });

  showSlide(currentSlide);

  const contactForm = document.getElementById('contactForm');
  const modal = document.getElementById('successModal');

  if (contactForm && modal) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const name = this.querySelector('input[type="text"]').value.trim();
      const email = this.querySelector('input[type="email"]').value.trim();
      const message = this.querySelector('textarea').value.trim();

      if (name && email && message) {
        modal.style.display = 'block';
        this.reset(); 
      }
    });

    const modalCloseBtn = document.getElementById("modalCloseBtn");
    if (modalCloseBtn) {
      modalCloseBtn.addEventListener("click", function () {
        modal.style.display = "none";
      });
    }

    window.addEventListener('click', function (event) {
      if (event.target === modal) {
        modal.style.display = 'none';
      }
    });
  }
});