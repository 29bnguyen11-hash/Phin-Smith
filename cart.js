// Cart Management JavaScript

function addToCart(itemName, itemImage, itemDescription) {
    // Get existing cart from localStorage
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    // Add item to cart
    const item = {
        name: itemName,
        image: itemImage,
        description: itemDescription,
        id: Date.now() // Create unique ID
    };
    
    cart.push(item);
    
    // Save updated cart to localStorage
    localStorage.setItem('cart', JSON.stringify(cart));
    
    // Optional: Show confirmation
    alert(itemName + ' added to cart!');
}

function displayCart() {
    // Get cart from localStorage
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const cartContainer = document.getElementById('cart-items');
    
    if (!cartContainer) {
        return; // Cart container doesn't exist on this page
    }
    
    if (cart.length === 0) {
        cartContainer.innerHTML = '<p>Your cart is empty. <a href="menu.html">Continue Shopping</a></p>';
        return;
    }
    
    let cartHTML = '';
    cart.forEach((item) => {
        cartHTML += `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p>${item.description}</p>
                </div>
                <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
            </div>
        `;
    });
    
    cartContainer.innerHTML = cartHTML;
}

function removeFromCart(itemId) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    // Filter out the item with matching ID
    cart = cart.filter(item => item.id !== itemId);
    
    // Save updated cart to localStorage
    localStorage.setItem('cart', JSON.stringify(cart));
    
    // Refresh display
    displayCart();
}

function clearCart() {
    localStorage.removeItem('cart');
    displayCart();
}

// Display cart when delivery page loads - wait for DOM to be ready
document.addEventListener('DOMContentLoaded', function() {
    displayCart();
});