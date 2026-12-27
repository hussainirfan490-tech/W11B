// Our food products
let products = [
    {
        name: "Pizza",
        price: 12,
        image: "images/pizza.jpg"
    },
    {
        name: "Burger",
        price: 8,
        image: "images/burger.jpg"
    },
    {
        name: "Pasta",
        price: 10,
        image: "images/pasta.jpg"
    }
];

// Get existing cart from cookie
let savedCart = Cookies.get("shopping_cart");

// Create an empty cart if no cookie exists
let cart = [];

if (savedCart !== undefined) {
    cart = JSON.parse(savedCart);
}

// Function to add products to cart
function addToCart(product) {

    cart.push(product);

    Cookies.set("shopping_cart", JSON.stringify(cart), {
        expires: 7
    });

    alert(product.name + " added to cart!");
}

// Pizza button
document.getElementById("pizza").addEventListener("click", function () {
    addToCart(products[0]);
});

// Burger button
document.getElementById("burger").addEventListener("click", function () {
    addToCart(products[1]);
});

// Pasta button
document.getElementById("pasta").addEventListener("click", function () {
    addToCart(products[2]);
});