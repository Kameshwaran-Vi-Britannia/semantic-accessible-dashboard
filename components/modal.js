// Opens and closes native <dialog> modals.
// <dialog>.showModal() traps focus, closes on Esc, and returns focus to the opener.
document.querySelectorAll("[data-open-modal]").forEach(function (button) {
  button.addEventListener("click", function () {
    var dialog = document.getElementById(button.getAttribute("data-open-modal"));
    if (dialog && typeof dialog.showModal === "function") {
      dialog.showModal();
    }
  });
});
