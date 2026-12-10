const products = [
    { id: 1, name: "Wireless Headphones", price: 2499 },
    { id: 2, name: "Smart Watch", price: 3299 },
    { id: 3, name: "Bluetooth Speaker", price: 1799 },
    { id: 4, name: "Digital Camera", price: 5999 }
];

function getCart() {
    return JSON.parse(localStorage.getItem("electroCart")) || [];
}

function saveCart(cart) {
    localStorage.setItem("electroCart", JSON.stringify(cart));
}

function updateCartCount() {
    const cart = getCart();
    document.querySelectorAll(".cart-count").forEach(element => {
        element.textContent = cart.length;
    });
}

function addToCart(id) {
    const cart = getCart();
    cart.push(id);
    saveCart(cart);
    updateCartCount();
    alert("Product added to cart successfully!");
}

function compareProducts() {
    const firstId = Number(document.getElementById("product1").value);
    const secondId = Number(document.getElementById("product2").value);

    const first = products.find(p => p.id === firstId);
    const second = products.find(p => p.id === secondId);

    const result = document.getElementById("comparison-result");

    if (firstId === secondId) {
        result.innerHTML = "Please select two different products.";
        return;
    }

    let message = "";

    if (first.price < second.price) {
        message = first.name + " is the lower-priced option.";
    } else {
        message = second.name + " is the lower-priced option.";
    }

    result.innerHTML = `
        <h3>Comparison Result</h3>
        <p>${first.name}: ₹${first.price.toLocaleString("en-IN")}</p>
        <p>${second.name}: ₹${second.price.toLocaleString("en-IN")}</p>
        <br>
        <strong>${message}</strong>
    `;
}

function displayCart() {
    const cart = getCart();
    const cartItems = document.getElementById("cart-items");
    const totalBox = document.getElementById("cart-total");
    const checkoutButton = document.getElementById("checkout-button");

    if (!cartItems) return;

    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="result-box">
                <p>Your cart is empty.</p>
                <a href="products.html" class="btn">Browse Products</a>
            </div>
        `;

        totalBox.innerHTML = "Total: ₹0";
        checkoutButton.style.display = "none";
        return;
    }

    checkoutButton.style.display = "inline-block";

    let total = 0;

    cart.forEach((id, index) => {
        const product = products.find(p => p.id === id);

        if (!product) return;

        total += product.price;

        cartItems.innerHTML += `
            <div class="cart-item">
                <div>
                    <strong>${product.name}</strong>
                    <p>₹${product.price.toLocaleString("en-IN")}</p>
                </div>
                <button class="remove-btn" onclick="removeFromCart(${index})">
                    Remove
                </button>
            </div>
        `;
    });

    totalBox.innerHTML = "Total: ₹" + total.toLocaleString("en-IN");
}

function removeFromCart(index) {
    const cart = getCart();
    cart.splice(index, 1);
    saveCart(cart);

    updateCartCount();
    displayCart();
}

function checkout() {
    const cart = getCart();

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    alert("Order placed successfully! (Demo order)");

    saveCart([]);
    updateCartCount();
    displayCart();

    document.getElementById("order-message").textContent =
        "Thank you! Your demo order has been placed successfully.";
}

document.addEventListener("DOMContentLoaded", function () {
    updateCartCount();
    displayCart();
});