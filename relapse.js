const btn = document.getElementById('playBtn');
const audio = document.getElementById('myAudio');

btn.addEventListener('click', () => {
  if (audio.paused) {
    audio.play();
    btn.innerHTML = "NOW PLAYING...";
    btn.style.borderColor = "#ff4d4d";
    btn.style.boxShadow = "0 0 30px rgba(255, 77, 77, 0.6)";
  } else {
    audio.pause();
    btn.innerHTML = "RESUME";
    btn.style.borderColor = "#fff";
  }
});