let heading = document.createElement("h1");
const color = localStorage.getItem("color");
const gender =
  localStorage.getItem("gender") === "male"
    ? "../assets/img/cookies/1.jpg"
    : "../assets/img/cookies/2.jpg";

document.getElementById("text").innerHTML =
  "<h1><img src='" +
  gender +
  "' alt='gender image'> Welcome <span style='color:" +
  color +
  "'>" +
  localStorage.getItem("signedIn").split(",")[0] +
  "</span>" +
  " you have visited this site " +
  "<span style='color: " +
  color +
  "'>" +
  localStorage.getItem(localStorage.getItem("signedIn")) +
  " </span>:) </h1>";
