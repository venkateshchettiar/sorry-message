const button = document.getElementById("surpriseBtn");
const surprise = document.getElementById("surprise");

button.addEventListener("click", () => {
  surprise.hidden = !surprise.hidden;
  button.textContent = surprise.hidden
    ? "Tap for a little hug 🧸"
    : "Sending you lots of love 💗";
});
