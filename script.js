// Small enhancements for the Pupuns starter page.
const year = document.querySelector("#year");

if (year) {
  year.textContent = new Date().getFullYear();
}
