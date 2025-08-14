const inputFields = document.querySelectorAll("input");

document.getElementById("submitbtn").addEventListener("click", function () {
  const userId = inputFields[0].value + "," + inputFields[1].value;
  const userStatus = localStorage.getItem(userId)
    ? parseInt(localStorage.getItem(userId)) + 1
    : 1;
  const dorpDownList =
    document.getElementById("color").selectedOptions[0].label;

  localStorage.setItem("signedIn", userId);
  localStorage.setItem(userId, userStatus);
  localStorage.setItem("color", dorpDownList);
  localStorage.setItem(
    "gender",
    inputFields[2].checked ? inputFields[2].value : inputFields[3].value
  );

  location.href = "./welcome.html";
});
