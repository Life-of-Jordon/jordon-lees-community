const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  navigation.classList.toggle("open", !isOpen);
});

navigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    navigation.classList.remove("open");
  }
});

const contactForm = document.querySelector("#contact-form");
const contactFormNote = document.querySelector("#contact-form-note");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const form = new FormData(contactForm);
  const subject = `[Community] ${form.get("topic")}`;
  const body = [
    `Name: ${form.get("name")}`,
    `Email: ${form.get("email")}`,
    `Topic: ${form.get("topic")}`,
    "",
    form.get("message"),
  ].join("\n");
  const mailto = `mailto:jordonmedia@lifeofjordon.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  contactFormNote.textContent = "Your email app should open with your message ready. Review it and press send there.";
  window.location.href = mailto;
});

document.querySelector("#year").textContent = new Date().getFullYear();
