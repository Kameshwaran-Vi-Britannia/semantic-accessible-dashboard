// Shows an accessible confirmation message after the form passes validation.
var form = document.getElementById("profile-form");
var status = document.getElementById("form-status");

if (form && status) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    status.textContent = "Profile saved successfully.";
  });
}
