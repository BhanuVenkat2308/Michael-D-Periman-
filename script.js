const toggle = document.querySelector(".menu-toggle");
const menu = document.querySelector("#menu");
function closeMenu() {
  toggle.setAttribute("aria-expanded", "false");
}
toggle.addEventListener("click", () => {
  toggle.setAttribute("aria-expanded", toggle.getAttribute("aria-expanded") !== "true");
});
document.addEventListener("click", event => {
  if (!toggle.contains(event.target)) closeMenu();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
    closeMenu();
    toggle.focus();
  }
});
menu.addEventListener("focusout", event => {
  if (!menu.contains(event.relatedTarget) && event.relatedTarget !== toggle) closeMenu();
});

const shelf = document.querySelector(".book-grid");
const prev = document.querySelector("#prev");
const next = document.querySelector("#next");
function updateButtons() {
  prev.disabled = shelf.scrollLeft <= 1;
  next.disabled = shelf.scrollLeft + shelf.clientWidth >= shelf.scrollWidth - 1;
}
function moveBook(direction) {
  const [first, second] = shelf.children;
  shelf.scrollBy({ left: direction * (second.offsetLeft - first.offsetLeft) });
}
prev.addEventListener("click", () => moveBook(-1));
next.addEventListener("click", () => moveBook(1));
shelf.addEventListener("scroll", updateButtons);
new ResizeObserver(updateButtons).observe(shelf);
updateButtons();

document.querySelector("form").addEventListener("submit", event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const subject = "Website inquiry from " + data.get("name");
  const body = data.get("message") + "\n\n" + data.get("name") + "\n" + data.get("email");
  const address = document.querySelector("#contact a").href;
  window.location.href = address + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
});
