const timeDisplay = document.querySelector(".time-display");
const startBtn = document.querySelector(".start");
const stopBtn = document.querySelector(".stop");
const resetBtn = document.querySelector(".reset");

const inputHours = document.getElementById("hours");
const inputMinutes = document.getElementById("minutes");
const inputSeconds = document.getElementById("seconds");

let countdownInterval;
let remainingTime = 0;

// Format time
function formatTime(ms) {
  let totalSeconds = Math.floor(ms / 1000);
  let hours = Math.floor(totalSeconds / 3600);
  let minutes = Math.floor((totalSeconds % 3600) / 60);
  let seconds = totalSeconds % 60;

  return (
    (hours < 10 ? "0" : "") + hours + ":" +
    (minutes < 10 ? "0" : "") + minutes + ":" +
    (seconds < 10 ? "0" : "") + seconds
  );
}

// Start countdown
startBtn.addEventListener("click", () => {
  if (countdownInterval) return; // prevent multiple intervals

  // Get input values
  let hours = parseInt(inputHours.value) || 0;
  let minutes = parseInt(inputMinutes.value) || 0;
  let seconds = parseInt(inputSeconds.value) || 0;

  // Convert to milliseconds
  remainingTime = (hours * 3600 + minutes * 60 + seconds) * 1000;

  if (remainingTime <= 0) {
    alert("Please enter a valid time!");
    return;
  }

  // Start interval
  countdownInterval = setInterval(() => {
    remainingTime -= 1000;
    timeDisplay.textContent = formatTime(remainingTime);

    if (remainingTime <= 0) {
      clearInterval(countdownInterval);
      countdownInterval = null;
      alert("⏰ Time’s up!");
    }
  }, 1000);
});

// Stop countdown
stopBtn.addEventListener("click", () => {
  clearInterval(countdownInterval);
  countdownInterval = null;
});

// Reset countdown
resetBtn.addEventListener("click", () => {
  clearInterval(countdownInterval);
  countdownInterval = null;
  remainingTime = 0;
  timeDisplay.textContent = "00:00:00";
  inputHours.value = "";
  inputMinutes.value = "";
  inputSeconds.value = "";
});