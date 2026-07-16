document.addEventListener("DOMContentLoaded", () => {
  const cartItems = document.getElementById("cart-items");
  const cartSummary = document.getElementById("cart-summary");

  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
  }

  function renderCart() {
    cartItems.innerHTML = "";
    cartSummary.innerHTML = "";

    if (cart.length === 0) {
      cartItems.innerHTML = `
                <div class="empty">
                    <h2>Your Cart is Empty 🛒</h2>
                    <p>Add some products to continue shopping.</p>
                </div>
            `;

      return;
    }

    let grandTotal = 0;

    cart.forEach((item, index) => {
      const quantity = item.quantity || 1;
      const total = quantity * item.price;

      grandTotal += total;

      const cartCard = document.createElement("div");

      cartCard.className = "cart-item";

      cartCard.innerHTML = `

            <div class="cart-item-flex">

                <img
                src="./img/${item.image}"
                alt="${item.name}"
                class="cart-image">

                <div class="cart-details">

                    <h3>${item.name}</h3>

                    <p><strong>Price :</strong> ₹${item.price}</p>

                    <div class="quantity-control">

                        <button class="decrease" data-index="${index}">−</button>

                        <span>${quantity}</span>

                        <button class="increase" data-index="${index}">+</button>

                    </div>

                    <p><strong>Total :</strong> ₹${total}</p>

                    <button class="remove" data-index="${index}">
                        Remove
                    </button>

                </div>

            </div>

            `;

      cartItems.appendChild(cartCard);
    });

    cartSummary.innerHTML = `

            <h2>Grand Total : ₹${grandTotal}</h2>

            <button class="checkout">
                Proceed To Checkout
            </button>

        `;

    addEvents();
  }

  function addEvents() {
    document.querySelectorAll(".increase").forEach((btn) => {
      btn.addEventListener("click", () => {
        const index = btn.dataset.index;

        cart[index].quantity++;

        saveCart();

        renderCart();
      });
    });

    document.querySelectorAll(".decrease").forEach((btn) => {
      btn.addEventListener("click", () => {
        const index = btn.dataset.index;

        if (cart[index].quantity > 1) {
          cart[index].quantity--;
        } else {
          cart.splice(index, 1);
        }

        saveCart();

        renderCart();
      });
    });

    document.querySelectorAll(".remove").forEach((btn) => {
      btn.addEventListener("click", () => {
        const index = btn.dataset.index;

        cart.splice(index, 1);

        saveCart();

        renderCart();
      });
    });

    const checkout = document.querySelector(".checkout");

    if (checkout) {
      checkout.addEventListener("click", () => {
        window.location.href = "payment.html";
      });
    }
  }

  renderCart();
});
