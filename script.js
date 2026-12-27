const form = document.getElementById("contact-form");
const feedback = document.getElementById("form-feedback");

form.addEventListener("submit", (event) => {
  event.preventDefault(); // Empêche le rechargement de la page
  const nom = document.getElementById("nom").value.trim();

  feedback.textContent = `Merci ${nom} ! Ton message a bien été enregistré (mode démo).`;
  form.reset();
});