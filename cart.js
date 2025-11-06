
const cartList = document.getElementById("cart-items");
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function renderCart() {
  cartList.innerHTML = "";

  if (cart.length === 0) {
    cartList.innerHTML = "<li>No books in cart yet.</li>";
    return;
  }

  cart.forEach((book, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <span>${book.title} - $${book.price}</span>
      <button class="remove-btn" onclick="removeFromCart(${index})">Remove</button>
    `;
    cartList.appendChild(li);
  });
}

function removeFromCart(index) {
  cart.splice(index, 1); 
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart(); 
}

renderCart();
