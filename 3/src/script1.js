const can = document.querySelector("canvas");
let counter = 0;

const shape = can.getContext("2d");
shape.fillStyle = "black";

function drawArc(times) {
  shape.beginPath();
  shape.clearRect(0, 0, can.width, can.height);
  shape.arc(200, 100, 50, 0, Math.PI, times % 2 === 0);
  shape.fill();
}

const interval = setInterval(function () {
  if (counter < 10) {
    drawArc(counter);
    counter++;
  } else {
    clearInterval(interval);
    shape.beginPath();
    shape.clearRect(0, 0, can.width, can.height);
    shape.arc(200, 100, 50, 0, Math.PI);
    shape.arc(200, 100, 50, 0, Math.PI, true);
    shape.fill();
  }
  console.log(counter);
}, 500);
