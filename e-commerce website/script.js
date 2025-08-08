let cart = [];
let total = 0;

function addToCart(product, price) {
  cart.push({ product, price });
  total += price;
  updateCart();
}

function updateCart() {
  const cartList = document.getElementById("cart-items");
  const cartCount = document.getElementById("cart-count");
  const totalDisplay = document.getElementById("total");

  cartList.innerHTML = '';
  cart.forEach((item, index) => {
    let li = document.createElement('li');
    li.textContent = `${item.product} - ₹${item.price}`;
    cartList.appendChild(li);
  });

  cartCount.textContent = cart.length;
  totalDisplay.textContent = `Total: ₹${total}`;
}
