document.addEventListener("DOMContentLoaded", function () {
  const cartContainer = document.querySelector(".container");
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  const updateLocalStorage = () => {
    localStorage.setItem("cart", JSON.stringify(cart));
  };

  const updateCartDisplay = () => {
    cartContainer.innerHTML = `
      <a href="index.html" class="continue"><button>Continue Shopping...</button></a>
      <h1 class="txt1">Your Cart</h1>
    `;

    if (cart.length === 0) {
      const emptyMessage = document.createElement("p");
      emptyMessage.classList.add("empty");
      emptyMessage.textContent = "Your cart is empty.";
      cartContainer.appendChild(emptyMessage);
      return;
    }

    let totalPrice = 0;

    cart.forEach((item, index) => {
      item.quantity = item.quantity || 1;
      const itemTotal = item.price * item.quantity;
      totalPrice += itemTotal;

      const itemDiv = document.createElement("div");
      itemDiv.classList.add("cart-item");
      itemDiv.innerHTML = `
      <div class="main">
      <img src="img/${item.image}" alt="${item.name}">
        <h3>${item.name}</h3>
        <p>Price: ₹${item.price}</p>
        <div class="quantity-control">
          <button class="decrease" data-index="${index}">−</button>
          <span>${item.quantity}</span>
          <button class="increase" data-index="${index}">+</button>
        </div>
        <p>Total: ₹${itemTotal}</p>
        <button class="remove" data-index="${index}">Remove</button>
        <hr>
      </div>
      `;
      cartContainer.appendChild(itemDiv);
    });

    const totalDiv = document.createElement("div");
    totalDiv.classList.add("cart-total");
    totalDiv.innerHTML = `<h2 class="totalp"> ₹${totalPrice}</h2><br>
      <a href="payment.html" class="payment"><button class="checkout">Checkout</button></a>`;
    totalDiv.querySelector(".checkout").addEventListener("click", () => {
      alert("Proceeding to checkout...");
    });

    cartContainer.appendChild(totalDiv);

    document.querySelectorAll(".increase").forEach((btn) =>
      btn.addEventListener("click", (e) => {
        const i = e.target.getAttribute("data-index");
        cart[i].quantity++;
        updateLocalStorage();
        updateCartDisplay();
      })
    );

    document.querySelectorAll(".decrease").forEach((btn) =>
      btn.addEventListener("click", (e) => {
        const i = e.target.getAttribute("data-index");
        if (cart[i].quantity > 1) {
          cart[i].quantity--;
        } else {
          cart.splice(i, 1);
        }
        updateLocalStorage();
        updateCartDisplay();
      })
    );

    document.querySelectorAll(".remove").forEach((btn) =>
      btn.addEventListener("click", (e) => {
        const i = e.target.getAttribute("data-index");
        cart.splice(i, 1);
        updateLocalStorage();
        updateCartDisplay();
      })
    );
  };

  updateCartDisplay();
});
