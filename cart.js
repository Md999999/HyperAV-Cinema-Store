// Add item to cart
function addToCart(name, price, image) {
  let storedCart = JSON.parse(localStorage.getItem('cart')) || [];

  // Check if product already exists in cart
  const existingItem = storedCart.find(item => item.name === name);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    storedCart.push({ name, price, image, quantity: 1 });
  }

  localStorage.setItem('cart', JSON.stringify(storedCart));
  updateCartCount();
  alert(`${name} added to cart!`);
}

// Load cart items from localStorage and display them
function loadCart() {
  const cartItems = document.getElementById('cart-items');
  if (!cartItems) return; // Prevent errors if we're not on cart.html

  const storedCart = JSON.parse(localStorage.getItem('cart')) || [];

  if (storedCart.length === 0) {
    cartItems.innerHTML = '<p>Your cart is empty!</p>';
    updateCartCount();
    return;
  }

  cartItems.innerHTML = '';
  let total = 0;

  storedCart.forEach((item, index) => {
    const cartItem = document.createElement('div');
    cartItem.className = 'cart-item';
    cartItem.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <div class="cart-details">
        <h3>${item.name}</h3>
        <p>Price: £${item.price}</p>
        <p>
          Quantity: 
          <button onclick="changeQuantity(${index}, -1)">➖</button> 
          ${item.quantity} 
          <button onclick="changeQuantity(${index}, 1)">➕</button>
        </p>
        <button class="remove-button" onclick="removeFromCart(${index})">Remove</button>
      </div>
    `;
    cartItems.appendChild(cartItem);
    total += item.price * item.quantity;
  });

  const totalDiv = document.createElement('div');
  totalDiv.className = 'cart-total';
  totalDiv.innerHTML = `Total: £${total.toFixed(2)}`;
  cartItems.appendChild(totalDiv);

  updateCartCount();
}

// Remove item from cart
function removeFromCart(index) {
  if (confirm('Are you sure you want to remove this item?')) {
    let storedCart = JSON.parse(localStorage.getItem('cart')) || [];
    storedCart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(storedCart));
    loadCart();
    updateCartCount();
  }
}

// Change quantity of an item in the cart
function changeQuantity(index, change) {
  let storedCart = JSON.parse(localStorage.getItem('cart')) || [];
  storedCart[index].quantity += change;

  if (storedCart[index].quantity <= 0) {
    if (confirm('Remove this item from cart?')) {
      storedCart.splice(index, 1);
    } else {
      storedCart[index].quantity = 1;
    }
  }

  localStorage.setItem('cart', JSON.stringify(storedCart));
  loadCart();
  updateCartCount();
}

// Update cart count in the header
function updateCartCount() {
  const storedCart = JSON.parse(localStorage.getItem('cart')) || [];
  const count = storedCart.reduce((total, item) => total + item.quantity, 0);
  const cartCountSpan = document.getElementById('cart-count');
  if (cartCountSpan) {
    cartCountSpan.textContent = count;
  }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
  loadCart();
  updateCartCount();
});
