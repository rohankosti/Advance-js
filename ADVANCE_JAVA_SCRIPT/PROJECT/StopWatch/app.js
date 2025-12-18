let display = document.getElementById("display");
let startBtn = document.getElementById("startBtn");
let stopBtn = document.getElementById("stopBtn");
let resetBtn = document.getElementById("resetBtn");

let hour = 0;
let min = 0;
let sec = 0;
let interval = null;

function Settime() {
  sec++;
  if (sec == 60) {
    sec = 0;
    min++;
  }

  if (min == 60) {
    min = 0;
    hour++;
  }

  // if (hour < 10) {
  //   hourtext = "0" + hour;
  // } else {
  //   hourtext = hour;
  // }

  // if (min < 10) {
  //   mintext = "0" + min;
  // } else {
  //   mintext = min;
  // }

  // if (sec < 10) {
  //   sectext = "0" + sec;
  // } else {
  //   sectext = sec;
  // }
  // display.textContent = `${hourtext}:${mintext}:${sectext}`;

  // display.textContent =
  //   (hour < 10 ? "0" + hour : hour) + ":" +
  //   (min < 10 ? "0" + min : min) +":" +
  //   (sec < 10 ? "0" + sec : sec);
}

startBtn.addEventListener("click", () => {
  if (!interval) {
    interval = setInterval(Settime, 1000);
    // interval = null;
  }
});

stopBtn.addEventListener("click", () => {
  clearInterval(interval);
  interval = null;
});

resetBtn.addEventListener("click", () => {
  clearInterval(interval);
  interval = null;
  min = 0;
  sec = 0;
  hour = 0;
  display.textContent = "00:00:00";
});
