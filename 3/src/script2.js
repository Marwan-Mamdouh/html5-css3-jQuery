const can = document.querySelector("canvas");
const shape = can.getContext("2d");
const position = {
  x: 0,
  y: 0,
  step: 5,
};

shape.moveTo(0, 0);
shape.beginPath();

const interval = setInterval(function () {
  if (position.x > 400) {
    clearInterval(interval);
    alert("done");
    return;
  }

  shape.lineTo(position.x, position.y);
  shape.stroke();
  position.x += position.step;
  position.y += position.step;
}, 100);
