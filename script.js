// Chels Designs Shopping Cart

// Start with zero items
let cartCount = 0;

// Find the cart counter
const cartDisplay = document.getElementById("cart-count");

// Find all Add to Cart buttons
const cartButtons = document.querySelectorAll(".add-to-cart");

// Listen for button clicks
cartButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        // Add one item to the cart
        cartCount++;

        // Update the website
        cartDisplay.textContent = cartCount;

        // Show a message
        alert("Product added to your cart!");

    });

});

// CHELS DESIGNS CONTACT FORM

const contactForm =
    document.getElementById("contact-form");

const formResponse =
    document.getElementById("form-response");

contactForm.addEventListener("submit", function(event) {

    // Stop the page from refreshing
    event.preventDefault();

    // Get the customer's information
    const customerName =
        document.getElementById("customer-name").value;

    const customerEmail =
        document.getElementById("customer-email").value;

    const product =
        document.getElementById("product-interest").value;

    // Display a confirmation
    formResponse.textContent =
        "Thank you, " + customerName +
        "! Your " + product +
        " inquiry is ready.";

    // Clear the form
    contactForm.reset();

});
