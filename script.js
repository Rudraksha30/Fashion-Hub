if (localStorage.getItem("isLoggedIn") !== "true") {
  window.location.href = "login-Signup.html";
}

document.addEventListener("DOMContentLoaded", function () {
  const cartButton = document.getElementById("cartButton");
  const addToCartBtns = document.querySelectorAll(".add-to-cart");
  const quantitySpan = cartButton.querySelector(".quantity");

  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  updateCartCounter();

  addToCartBtns.forEach((button) => {
    button.addEventListener("click", function () {
      const itemName = button.getAttribute("data-name");
      const itemPrice = parseInt(button.getAttribute("data-price"));
      const itemImage = button.getAttribute("data-image");

      const existingItem = cart.find((item) => item.name === itemName);
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        cart.push({
          name: itemName,
          image: itemImage,
          price: itemPrice,
          quantity: 1,
        });
      }

      localStorage.setItem("cart", JSON.stringify(cart));
      updateCartCounter();
      showAlert(`Item added to cart!`);
    });
  });

  function updateCartCounter() {
    let totalQuantity = 0;
    cart.forEach((item) => (totalQuantity += item.quantity));
    quantitySpan.textContent = totalQuantity;
    cartButton.setAttribute("data-quantity", totalQuantity);
  }

  function showAlert(message) {
    const alertBox = document.createElement("div");
    alertBox.textContent = message;
    alertBox.classList.add("alert-box");
    document.body.appendChild(alertBox);

    setTimeout(() => {
      alertBox.style.opacity = "0";
      setTimeout(() => alertBox.remove(), 500);
    }, 2000);
  }
});

const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("navMenu");

if (hamburger) {
  hamburger.addEventListener("click", () => {
    navMenu.classList.toggle("active");
    hamburger.classList.toggle("active");
  });
}
