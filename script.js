let cart = [];
let total = 0;

function addToCart(product, price) {
  cart.push({ product, price });
  total += price;
  updateCart();
}

function updateCart() {
  const cartList = document.getElementById('cart-items');
  cartList.innerHTML = '';
  
  cart.forEach(item => {
    const li = document.createElement('li');
    li.textContent = `${item.product} - Rp ${item.price.toLocaleString('id-ID')}`;
    cartList.appendChild(li);
  });
  
  document.getElementById('total').textContent = `Total: Rp ${total.toLocaleString('id-ID')}`;
}