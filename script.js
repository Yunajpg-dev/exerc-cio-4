const form = document.querySelector("form");
const nameInput = document.getElementById("nome");
const emailInput = document.getElementById("email");
const birthDateInput = document.getElementById("data");
const passwordInput = document.getElementById("senha");
const confirmPasswordInput = document.getElementById("confirm-senha");

if (
  form &&
  nameInput &&
  emailInput &&
  birthDateInput &&
  passwordInput &&
  confirmPasswordInput
) {
  const errorMessage = document.createElement("p");
  errorMessage.id = "error-message";
  errorMessage.style.color = "red";
  errorMessage.style.fontWeight = "bold";
  form.appendChild(errorMessage);

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const birthDate = birthDateInput.value.trim();
    const password = passwordInput.value;
    const confirmPassword = confirmPasswordInput.value;

    if (!name || !email || !birthDate || !password || !confirmPassword) {
      errorMessage.textContent = "Por favor, preencha todos os campos.";
      return;
    }

    if (password !== confirmPassword) {
      errorMessage.textContent = "As senhas nao coincidem.";
      return;
    }

    errorMessage.textContent = "";
    window.location.href = "index2.html";
  });
} else {
  console.error("Nao foi possivel encontrar todos os campos do formulario.");
}
