// ===== 1. Mobile menu =====
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(isOpen));
  menuBtn.textContent = isOpen ? "Close" : "Menu";
});

// Close the menu after tapping a link
nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.textContent = "Menu";
  });
});

// ===== 2. Enquiry form -> opens WhatsApp with a ready message =====
const PHONE = "919999999999"; // CHANGE THIS to the real number (country code + number, no + or spaces)

const form = document.getElementById("enquiryForm");
const formError = document.getElementById("formError");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = form.name.value.trim();
  const cls = form.cls.value;
  const subject = form.subject.value;

  // Check that every field is filled
  if (!name || !cls || !subject) {
    formError.hidden = false;
    return;
  }
  formError.hidden = true;

  const message =
    `Hi, I want to book a free demo class.\n` +
    `Student: ${name}\nClass: ${cls}\nSubject: ${subject}`;

  const url = `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener");
  form.reset();
});
