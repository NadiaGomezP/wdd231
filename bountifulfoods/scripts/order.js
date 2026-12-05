const query = new URLSearchParams(window.location.search);
const requiredFields = ["firstName", "email", "phone", "fruit1", "fruit2", "fruit3"];
const orderStatus = document.querySelector("#order-status");
const orderDetails = document.querySelector("#order-details");

const hasOrder = requiredFields.every((field) => {
  const value = query.get(field);
  return value !== null && value.trim() !== "";
});

if (hasOrder) {
  document.querySelector("#result-name").textContent = query.get("firstName");
  document.querySelector("#result-email").textContent = query.get("email");
  document.querySelector("#result-phone").textContent = query.get("phone");
  document.querySelector("#result-fruits").textContent = [
    query.get("fruit1"),
    query.get("fruit2"),
    query.get("fruit3"),
  ].join(", ");
  document.querySelector("#result-instructions").textContent =
    query.get("instructions")?.trim() || "None";
  document.querySelector("#result-date").textContent =
    new Intl.DateTimeFormat(undefined, { dateStyle: "long" }).format(new Date());
  orderDetails.hidden = false;
  orderStatus.textContent = `Thanks, ${query.get("firstName")}. Your order details are below.`;
} else {
  orderStatus.textContent = "No complete order was received. Please use the form to create your drink.";
}
