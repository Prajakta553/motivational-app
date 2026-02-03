const audio = document.getElementById("audio");
const popup = document.getElementById("popup");

const messages = [
  "Believe in yourself 💪",
  "You are stronger than you think 🔥",
  "Never give up 🌟",
  "Success is coming 🚀"
];

let intervalId;

audio.addEventListener("play", () => {
  intervalId = setInterval(showMessage, 8000);
});

audio.addEventListener("pause", stopMessages);
audio.addEventListener("ended", stopMessages);

function showMessage() {
  const msg = messages[Math.floor(Math.random() * messages.length)];
  popup.innerText = msg;
  popup.style.display = "block";

  setTimeout(() => {
    popup.style.display = "none";
  }, 3000);
}

function stopMessages() {
  clearInterval(intervalId);
}
