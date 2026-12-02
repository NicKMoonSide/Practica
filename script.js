const message = document.querySelector("#message");
const greetingButton = document.querySelector("#greeting-button");

greetingButton.addEventListener("click", () => {
  message.textContent = "¡Hola mundo!";
});
