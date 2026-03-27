const form = document.getElementById("consultationForm");
const successMessage = document.getElementById("successMessage");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const formData = new FormData(form);
  const data = new URLSearchParams(formData);

  fetch("https://script.google.com/macros/s/AKfycbzjSdOA6Wdecqdiff__Vvx9tC6svD0A5Dkr0tmf8-ZuMVrEqVovG5kxBGmuBLAfFeEL/exec", {
    method: "POST",
    body: data
  })
  .then(response => response.text())
  .then(result => {
    successMessage.style.display = "block";
    form.reset();
    setTimeout(() => successMessage.style.display = "none", 2000);
  })
  .catch(error => alert("Error submitting form: " + error));
});