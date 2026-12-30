const products = document.querySelector(".list-products");
const total = document.querySelector(".total");
const emptyCart = document.querySelector(".empty-cart");

function updateTotal() {
  let sum = 0;
  const cards = products.querySelectorAll(".card");

  for (const card of cards) {
    const price = parseFloat(card.querySelector(".unit-price").textContent);
    const quantity = Number(card.querySelector(".quantity").textContent);
    sum += price * quantity;
  }

  total.textContent = sum + " $";
  emptyCart.hidden = cards.length !== 0;
}

products.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;

  const card = button.closest(".card");
  const quantity = card.querySelector(".quantity");
  const count = Number(quantity.textContent);

  switch (button.dataset.action) {
    case "increase":
      quantity.textContent = count + 1;
      break;
    case "decrease":
      quantity.textContent = Math.max(0, count - 1);
      break;
    case "remove":
      card.parentElement.remove();
      break;
    case "like":
      const liked = button.getAttribute("aria-pressed") === "true";
      button.setAttribute("aria-pressed", String(!liked));
      return;
  }

  updateTotal();
});

updateTotal();
