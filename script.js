const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
const form = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");
const typing = document.getElementById("typing");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("show");
  });
});

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = form.querySelector("input[type='text']").value.trim();
  const email = form.querySelector("input[type='email']").value.trim();
  const message = form.querySelector("textarea").value.trim();

  if (!name || !email || !message) {
    formMessage.textContent = "Please fill in all fields.";
    return;
  }

  formMessage.textContent = "Sending...";

  emailjs
    .send("service_hq84bhs", "template_8uw9ijy", {
      from_name: name,
      from_email: email,
      message: message,
    })
    .then(function (response) {
      console.log("SUCCESS", response);
      formMessage.textContent = "Message sent successfully!";
      form.reset();
    })
    .catch(function (error) {
      console.error("EMAILJS ERROR:", error);
      formMessage.textContent = "Failed to send message.";
    });
});

const words = ["Web Developer", "Frontend Developer", "UI Designer"];
let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {
  const currentWord = words[wordIndex];

  if (!deleting) {
    typing.textContent = currentWord.substring(0, charIndex + 1);
    charIndex++;

    if (charIndex === currentWord.length) {
      deleting = true;
      setTimeout(typeEffect, 1200);
      return;
    }
  } else {
    typing.textContent = currentWord.substring(0, charIndex - 1);
    charIndex--;

    if (charIndex === 0) {
      deleting = false;
      wordIndex = (wordIndex + 1) % words.length;
    }
  }

  setTimeout(typeEffect, deleting ? 60 : 100);
}

typeEffect();

// Initialize AOS
AOS.init({
  duration: 1000,
  once: true,
  offset: 80,
});