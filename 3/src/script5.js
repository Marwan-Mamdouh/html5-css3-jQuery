const can = document.querySelector("canvas");
const shape = can.getContext("2d");

const img = new Image();
img.src = "./assets/images/meme.jpeg";

img.onload = function () {
  shape.drawImage(img, 10, 10, can.width, can.height);
  writeOnImage(200, "50px", "person.prototype");
  writeOnImage(500, "40px", "class person extends");
};

function writeOnImage(y, fontSize, text) {
  shape.shadowColor = "#00000087";
  shape.shadowOffsetX = 3;
  shape.shadowOffsetY = 3;
  shape.font = `${fontSize} Arial`;
  shape.fillStyle = "black";
  shape.textAlign = "center";
  shape.textBaseline = "";
  shape.fillText(text, 600, y);
}
