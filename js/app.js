const cartCount = document.querySelector("#cart-count");
const addButtons = document.querySelectorAll(".add-btn");
const clearButton = document.querySelector("#clear-cart");
let count = 0;
addButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    count = count + 1;
    cartCount.textContent = count;
  });
});
clearButton.addEventListener("click", function () {
  count = 0;
  cartCount.textContent = count;
});
