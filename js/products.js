function addToCart(id) {
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  cart.push({ productId: id, qty: 1 });
  localStorage.setItem('cart', JSON.stringify(cart));
  alert("Đã thêm sản phẩm vào giỏ!");
}
function addToCart(button) {
  const product = button.closest(".product");
  const id = product.dataset.id;
  const name = product.dataset.name;
  const price = product.dataset.price;
  const image = product.dataset.image;

  const cartItem = { id, name, price, image, quantity: 1 };

  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  // Kiểm tra nếu sản phẩm đã có
  const existingItem = cart.find(item => item.id === id);
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push(cartItem);
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  alert("Đã thêm vào giỏ hàng!");
}
