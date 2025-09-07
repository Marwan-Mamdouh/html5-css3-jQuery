const shape = document.querySelector("canvas").getContext("2d");

const gradient1 = shape.createLinearGradient(0, 0, 0, 300);
const gradient2 = shape.createLinearGradient(250, 250, 250, 450);
const gradient3 = shape.createLinearGradient(0, 0, 0, 600);

gradient1.addColorStop(0, "black");
gradient1.addColorStop(0.5, "white");
gradient1.addColorStop(1, "white");

shape.fillStyle = gradient1;
shape.fillRect(50, 50, 400, 300);

gradient2.addColorStop(0, "blue");
gradient2.addColorStop(0.5, "white");
gradient2.addColorStop(0.75, "white");
gradient2.addColorStop(1, "white");

shape.fillStyle = gradient2;
shape.fillRect(50, 250, 400, 150);

gradient3.addColorStop(0, "yellow");
gradient3.addColorStop(0.15, "yellow");
gradient3.addColorStop(0.3, "yellow");
gradient3.addColorStop(0.35, "transparent");
gradient3.addColorStop(0.5, "transparent");
gradient3.addColorStop(0.75, "transparent");
gradient3.addColorStop(1, "transparent");

shape.lineWidth = 10;
shape.strokeStyle = gradient3;
shape.strokeRect(150, 120, 200, 150);
