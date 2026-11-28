import { discoverItems } from "../data/discover.mjs";

const gallery = document.querySelector("#discover-gallery");
const visitMessage = document.querySelector("#visit-message");

if (gallery) {
  gallery.replaceChildren(...discoverItems.map((item, index) => {
    const card = document.createElement("section");
    card.className = "discover-card";

    const heading = document.createElement("h2");
    heading.textContent = item.name;

    const figure = document.createElement("figure");
    const image = document.createElement("img");
    image.src = `./images/${item.image}`;
    image.alt = `${item.name} in La Boca`;
    image.width = 300;
    image.height = 200;
    image.loading = index === 0 ? "eager" : "lazy";
    image.fetchPriority = index === 0 ? "high" : "auto";
    image.decoding = "async";
    figure.append(image);

    const address = document.createElement("address");
    address.textContent = item.address;

    const description = document.createElement("p");
    description.textContent = item.description;

    const button = document.createElement("button");
    button.type = "button";
    button.textContent = "Learn More";
    button.addEventListener("click", () => {
      window.open(
        `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${item.name}, ${item.address}, Buenos Aires`)}`,
        "_blank",
        "noopener,noreferrer"
      );
    });

    card.append(heading, figure, address, description, button);
    return card;
  }));
}

if (visitMessage) {
  const lastVisit = Number(localStorage.getItem("chamber-discover-last-visit"));
  const now = Date.now();

  if (!lastVisit) {
    visitMessage.textContent = "Welcome! Let us know if you have any questions.";
  } else {
    const elapsedMilliseconds = now - lastVisit;
    const elapsedDays = Math.floor(elapsedMilliseconds / 86400000);

    if (elapsedDays < 1) {
      visitMessage.textContent = "Back so soon! Awesome!";
    } else {
      visitMessage.textContent = `You last visited ${elapsedDays} ${elapsedDays === 1 ? "day" : "days"} ago.`;
    }
  }

  localStorage.setItem("chamber-discover-last-visit", String(now));
}
