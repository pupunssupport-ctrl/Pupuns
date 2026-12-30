const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();

const products = {
  fish: { name: "Little Ocean Fish Necklace", price: 455 },
  flower: { name: "Bloom & Blossom Necklace", price: 315 }
};
const cart = new Map();
const cartCount = document.querySelector("#cart-count");
const cartItems = document.querySelector("#cart-items");
const cartSummary = document.querySelector("#cart-summary");
const cartTotal = document.querySelector("#cart-total");
const orderButton = document.querySelector("#whatsapp-order");

function renderCart() {
  const entries = [...cart.entries()];
  const count = entries.reduce((sum, [, qty]) => sum + qty, 0);
  const total = entries.reduce((sum, [id, qty]) => sum + products[id].price * qty, 0);
  cartCount.textContent = count;
  cartSummary.textContent = count ? `${count} item${count === 1 ? "" : "s"} in your cart` : "Your cart is empty.";
  cartTotal.textContent = `₹${total.toLocaleString("en-IN")}`;
  orderButton.disabled = count === 0;

  if (!entries.length) {
    cartItems.innerHTML = '<p class="empty-cart">Add a handcrafted favourite and it will appear here.</p>';
    return;
  }

  cartItems.replaceChildren();
  entries.forEach(([id, qty]) => {
    const product = products[id];
    const row = document.createElement("div");
    row.className = "cart-item";
    const details = document.createElement("div");
    const title = document.createElement("strong");
    title.textContent = product.name;
    const meta = document.createElement("small");
    meta.textContent = `Quantity: ${qty} · ₹${(product.price * qty).toLocaleString("en-IN")}`;
    details.append(title, meta);
    const remove = document.createElement("button");
    remove.className = "remove-item";
    remove.type = "button";
    remove.textContent = "Remove";
    remove.setAttribute("aria-label", `Remove ${product.name} from cart`);
    remove.addEventListener("click", () => {
      cart.delete(id);
      renderCart();
    });
    row.append(details, remove);
    cartItems.append(row);
  });
}

document.querySelectorAll("[data-add]").forEach(button => {
  button.addEventListener("click", () => {
    const id = button.dataset.add;
    const quantityInput = button.closest(".product-card").querySelector(".quantity");
    const quantity = Math.max(1, Math.min(20, Number.parseInt(quantityInput.value, 10) || 1));
    quantityInput.value = quantity;
    cart.set(id, (cart.get(id) || 0) + quantity);
    renderCart();
    const original = "Add to cart";
    button.innerHTML = "Added <span>✓</span>";
    window.setTimeout(() => { button.innerHTML = original + " <span>＋</span>"; }, 1300);
  });
});

orderButton.addEventListener("click", () => {
  const entries = [...cart.entries()];
  if (!entries.length) return;
  const lines = entries.map(([id, qty]) => `• ${products[id].name} — Quantity: ${qty} — ₹${(products[id].price * qty).toLocaleString("en-IN")}`);
  const total = entries.reduce((sum, [id, qty]) => sum + products[id].price * qty, 0);
  const message = [
    "Hello Pupuns! I'd like to place an order:",
    "",
    ...lines,
    "",
    `Total: ₹${total.toLocaleString("en-IN")}`,
    "",
    "Please confirm availability and delivery details. Thank you!"
  ].join("\n");
  const whatsappUrl = "https://wa.me/916290213974?text=" + encodeURIComponent(message);
  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
});

renderCart();