const red = document.getElementById("red");
const green = document.getElementById("green");
const blue = document.getElementById("blue");
const opacity = document.getElementById("opacity");
const paragraph = document.getElementById("text");

red.addEventListener("input", changeColors);
green.addEventListener("input", changeColors);
blue.addEventListener("input", changeColors);
opacity.addEventListener("input", changeColors);

function changeColors() {
  paragraph.style.color = `rgba(${red.value},${green.value},${blue.value},${opacity.value})`;
}
