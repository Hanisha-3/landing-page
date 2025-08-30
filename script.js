const countdown = () => {
  const eventDate = new Date("2025-12-31 23:59:59").getTime();
  const now = new Date().getTime();
  const gap = eventDate - now;

  if (gap < 0) return;

  const second = 1000;
  const minute = second * 60;
  const hour = minute * 60;
  const day = hour * 24;

  const d = Math.floor(gap / day);
  const h = Math.floor((gap % day) / hour);
  const m = Math.floor((gap % hour) / minute);
  const s = Math.floor((gap % minute) / second);

  document.getElementById("days").innerText = d;
  document.getElementById("hours").innerText = h;
  document.getElementById("minutes").innerText = m;
  document.getElementById("seconds").innerText = s;
};

setInterval(countdown, 1000);


const musicBtn = document.getElementById("musicBtn");
const btsSong = document.getElementById("btsSong");
let isPlaying = false;

musicBtn.addEventListener("click", () => {
  if (!isPlaying) {
    btsSong.play();
    isPlaying = true;
    musicBtn.style.color = "#00ffcc";
  } else {
    btsSong.pause();
    isPlaying = false;
    musicBtn.style.color = "#fff";
  }
});
