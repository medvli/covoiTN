
const form = document.querySelector("#contact-form");
const message = document.querySelector("#contact-message");

form.addEventListener("submit", event => {
  event.preventDefault();

  const contact = {
    nom: document.querySelector("#name").value.trim(),
    email: document.querySelector("#email").value.trim(),
    sujet: document.querySelector("#subject").value.trim(),
    contenu: document.querySelector("#content").value.trim(),
    date: new Date().toISOString()
  };

  if (!contact.nom || !contact.email ||
      !contact.sujet || contact.contenu.length < 10) {
    message.textContent = "Veuillez remplir correctement tous les champs.";
    message.className = "message error";
    return;
  }

  const messages = JSON.parse(
    localStorage.getItem("covoitTN_messages") || "[]"
  );

  messages.push(contact);

  localStorage.setItem(
    "covoitTN_messages",
    JSON.stringify(messages)
  );

  message.textContent =
    "Votre message a été enregistré localement. Merci pour votre confiance !";

  message.className = "message success";
  form.reset();
});
