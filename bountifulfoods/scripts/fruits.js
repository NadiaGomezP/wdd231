const FRUIT_DATA_URL = "https://brotherblazzard.github.io/canvas-content/fruit.json";

export async function fetchFruits() {
  const response = await fetch(FRUIT_DATA_URL);

  if (!response.ok) {
    throw new Error(`Fruit data request failed with status ${response.status}.`);
  }

  const records = await response.json();

  if (!Array.isArray(records)) {
    throw new TypeError("Fruit data response must be an array.");
  }

  const fruits = records.filter((fruit) => (
    fruit
    && typeof fruit.name === "string"
    && typeof fruit.family === "string"
    && typeof fruit.genus === "string"
    && typeof fruit.order === "string"
    && fruit.nutritions
    && ["carbohydrates", "protein", "fat", "calories", "sugar"].every(
      (key) => Number.isFinite(fruit.nutritions[key])
    )
  ));

  if (fruits.length < 15) {
    throw new Error(`Fruit data contains only ${fruits.length} complete records; 15 are required.`);
  }

  return fruits;
}
