const menuButton = document.querySelector(".menu-toggle");
const primaryNavigation = document.querySelector("#primary-nav");

if (menuButton && primaryNavigation) {
  menuButton.addEventListener("click", () => {
    const expanded = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!expanded));
    primaryNavigation.classList.toggle("is-open", !expanded);
  });
}

document.querySelectorAll("[data-current-year]").forEach((year) => {
  year.textContent = String(new Date().getFullYear());
});

const drinkCount = document.querySelector("[data-drink-count]");

if (drinkCount) {
  const savedCount = Number.parseInt(localStorage.getItem("bountiful-drink-count") || "0", 10);
  drinkCount.textContent = String(Number.isSafeInteger(savedCount) && savedCount >= 0 ? savedCount : 0);
}
