const media = document.querySelector("video");
const play = document.getElementById("play");
const speedDown = document.getElementById("speedDown");
const speedUp = document.getElementById("speedUp");
const goBackward5 = document.getElementById("goBackward5");
const goForward5 = document.getElementById("goForward5");

const displayTime = document.getElementById("currentTime");

const timeLine = document.getElementById("timeLine");
const volume = document.getElementById("volume");

play.addEventListener("click", function () {
  if (media.paused) {
    play.setAttribute("value", "pause");
    media.play();
  } else {
    play.setAttribute("value", "play");
    media.pause();
  }
});

speedDown.addEventListener("click", function () {
  media.playbackRate -= 0.5;
});

speedUp.addEventListener("click", function () {
  if (media.playbackRate < 16) {
    media.playbackRate += 0.5;
  }
});

goBackward5.addEventListener("click", function () {
  media.currentTime -= 5;
});

goForward5.addEventListener("click", function () {
  media.currentTime += 5;
});

media.addEventListener("timeupdate", function () {
  timeLine.max = media.duration;
  timeLine.value = media.currentTime;

  displayTime.innerText = `${padAndRoundNumbers(
    media.currentTime / 60
  )}:${padAndRoundNumbers(media.currentTime % 60)} / ${padAndRoundNumbers(
    timeLine.max / 60
  )}:${padAndRoundNumbers(timeLine.max % 60)}`;
});

function padAndRoundNumbers(num) {
  num = Math.floor(num);
  return String(num).padStart(2, "0");
}

timeLine.addEventListener("change", function () {
  media.currentTime = timeLine.value;
  timeLine.max = media.duration;
});

volume.addEventListener("change", function () {
  media.volume = volume.value;
});
