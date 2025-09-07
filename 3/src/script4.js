const shape = document.querySelector("canvas").getContext("2d");

const grad1 = shape.createRadialGradient(200, 200, 30, 200, 200, 450);
const grad2 = shape.createRadialGradient(200, 200, 30, 200, 200, 250);

function drawGird(grid) {
  let color;
  for (let index = 0; index <= 1; index += 0.5) {
    if (index === 0.5) {
      color = "blue";
    } else {
      color = "white";
    }
    grid.addColorStop(index, color);
  }
}

function draw(grad, position) {
  shape.beginPath();
  shape.arc(200, 200, position, 0, Math.PI * 2);
  shape.fillStyle = grad;
  shape.fill();
  shape.closePath();
}

drawGird(grad1);
draw(grad1, 200);

drawGird(grad2);
draw(grad2, 150);

shape.font = "250px Arial";
shape.fillStyle = "black";
shape.textAlign = "center";
shape.textBaseline = "middle";
shape.fillText("M", 200, 200);
