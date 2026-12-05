import { fetchFruits } from "./fruits.js";

const fruitStatus = document.querySelector("#fruit-status");
const fruitGrid = document.querySelector("#fruit-grid");
const fruitDialog = document.querySelector("#fruit-dialog");
const dialogTitle = document.querySelector("#fruit-dialog-title");
const dialogDetails = document.querySelector("#fruit-dialog-details");
const fruitSelects = [
  document.querySelector("#fruit-one"),
  document.querySelector("#fruit-two"),
  document.querySelector("#fruit-three"),
];
const orderForm = document.querySelector(".drink-form");
const orderSubmit = document.querySelector("#order-submit");

function addFact(list, label, value) {
  const term = document.createElement("dt");
  const description = document.createElement("dd");
  term.textContent = label;
  description.textContent = `${value}`;
  list.append(term, description);
}

function makeFruitCard(fruit) {
  const card = document.createElement("article");
  const title = document.createElement("h3");
  const facts = document.createElement("dl");
  const detailsButton = document.createElement("button");

  card.className = "fruit-card";
  facts.className = "fruit-facts";
  title.textContent = fruit.name;

  addFact(facts, "Family", fruit.family);
  addFact(facts, "Genus", fruit.genus);
  addFact(facts, "Order", fruit.order);
  addFact(facts, "Carbohydrates", `${fruit.nutritions.carbohydrates} g`);

  detailsButton.type = "button";
  detailsButton.textContent = `Nutrition details for ${fruit.name}`;
  detailsButton.addEventListener("click", () => {
    dialogTitle.textContent = `${fruit.name} nutrition`;
    dialogDetails.replaceChildren();
    addFact(dialogDetails, "Family", fruit.family);
    addFact(dialogDetails, "Genus", fruit.genus);
    addFact(dialogDetails, "Order", fruit.order);
    addFact(dialogDetails, "Carbohydrates", `${fruit.nutritions.carbohydrates} g`);
    addFact(dialogDetails, "Protein", `${fruit.nutritions.protein} g`);
    addFact(dialogDetails, "Fat", `${fruit.nutritions.fat} g`);
    addFact(dialogDetails, "Calories", fruit.nutritions.calories);
    addFact(dialogDetails, "Sugar", `${fruit.nutritions.sugar} g`);
    fruitDialog.showModal();
  });

  card.append(title, facts, detailsButton);
  return card;
}

function populateFruitChoices(fruits) {
  fruitSelects.forEach((select) => {
    const options = fruits.map((fruit) => {
      const option = document.createElement("option");
      option.value = fruit.name;
      option.textContent = fruit.name;
      return option;
    });

    select.replaceChildren(new Option("Choose a fruit", ""), ...options);
    select.disabled = false;
  });
  orderSubmit.disabled = false;
}

async function loadFruitCatalog() {
  try {
    const fruits = await fetchFruits();
    const displayedFruits = fruits.slice(0, 15);
    fruitGrid.replaceChildren(...displayedFruits.map(makeFruitCard));
    populateFruitChoices(fruits);
    fruitStatus.textContent = `Showing ${displayedFruits.length} fruits. Choose any three for your drink.`;
  } catch (error) {
    console.error("Unable to load the fruit catalog.", error);
    fruitStatus.textContent = "The fruit list could not be loaded. Please refresh the page to try again.";
  }
}

if (fruitDialog) {
  fruitDialog.addEventListener("click", (event) => {
    if (event.target === fruitDialog) {
      fruitDialog.close();
    }
  });
}

if (orderForm) {
  orderForm.addEventListener("submit", () => {
    const storedCount = Number.parseInt(localStorage.getItem("bountiful-drink-count") || "0", 10);
    const currentCount = Number.isSafeInteger(storedCount) && storedCount >= 0 ? storedCount : 0;
    localStorage.setItem("bountiful-drink-count", String(currentCount + 1));
  });
}

loadFruitCatalog();
