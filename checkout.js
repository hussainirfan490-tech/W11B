// Get the shopping cart cookie
let savedCart = Cookies.get("shopping_cart");

// Create an empty cart
let cart = [];

// If cookie exists, convert it into an array
if (savedCart !== undefined) {
    cart = JSON.parse(savedCart);
}

// Select HTML elements
let cartItems = document.getElementById("cart-items");
let totalPrice = document.getElementById("total-price");
let clearButton = document.getElementById("clear-cart");

// Function to display cart items
function displayCart() {

    // Clear previous display
    cartItems.innerHTML = "";

    let total = 0;

    // Check if cart is empty
    if (cart.length === 0) {
        cartItems.innerHTML = "<p>You don't have anything picked!</p>";
        totalPrice.textContent = "Total: $0";
        return;
    }

    // Loop through every selected product
    for (let i = 0; i < cart.length; i++) {

        let product = cart[i];

        // Create product card
        let card = document.createElement("div");
        card.className = "product";

        // Create image
        let image = document.createElement("img");
        image.src = product.image;
        image.alt = product.name;

        // Create product name
        let name = document.createElement("h3");
        name.textContent = product.name;

        // Create price
        let price = document.createElement("p");
        price.textContent = "Price: $" + product.price;

        // Create delete button
        let deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";

        // Delete only this item
        deleteButton.addEventListener("click", function () {

            cart.splice(i, 1);

            Cookies.set("shopping_cart", JSON.stringify(cart), {
                expires: 7
            });

            displayCart();
        });

        // Add everything to the card
        card.appendChild(image);
        card.appendChild(name);
        card.appendChild(price);
        card.appendChild(deleteButton);

        // Display card on page
        cartItems.appendChild(card);

        // Add product price to total
        total += product.price;
    }

    // Display total price
    totalPrice.textContent = "Total: $" + total;
}

// Clear the entire cart
clearButton.addEventListener("click", function () {

    cart = [];

    Cookies.remove("shopping_cart");

    displayCart();
});

// Display cart when page loads
displayCart();