document.addEventListener("DOMContentLoaded", () => {
  // Visit Button
  const visitButton = document.querySelector(".visit-button");

  if (visitButton) {
    visitButton.addEventListener("click", (event) => {
      event.preventDefault();
      window.open("https://figmaland.com/", "_blank");
    });
  }
});
