
const products = [
    {
        id: 1,
        name: "Espresso",
        category: "Drinks",
        price: 18,
        image: "https://images.unsplash.com/photo-1510707577719-ae7c14805e76?w=700"
    },
    {
        id: 2,
        name: "Cappuccino",
        category: "Drinks",
        price: 25,
        image: "https://images.unsplash.com/photo-1534778101976-62847782c213?w=700"
    },
    {
        id: 3,
        name: "Latte",
        category: "Drinks",
        price: 28,
        image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=700"
    },
    {
        id: 4,
        name: "Chocolate Cake",
        category: "Desserts",
        price: 35,
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=700"
    },
    {
        id: 5,
        name: "Cheesecake",
        category: "Desserts",
        price: 40,
        image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=700"
    },
    {
        id: 6,
        name: "Pizza",
        category: "Food",
        price: 55,
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=700"
    }
];

let cart = [];

const productsContainer = document.getElementById("products");

function displayProducts(category = "Tous") {
    productsContainer.innerHTML = "";

    const filtered = category === "Tous"
        ? products
        : products.filter(product => product.category === category);

    filtered.forEach(product => {
        productsContainer.innerHTML += `
            <div class="product-card">
                <img src="${product.image}" alt="${product.name}">
                <div class="product-info">
                    <h3>${product.name}</h3>
                    <p>${product.price} DH</p>
                    <button onclick="addToCart(${product.id})">
                        Ajouter au panier
                    </button>
                </div>
            </div>
        `;
    });
}

function filterProducts(category, button) {
    displayProducts(category);

    document.querySelectorAll(".category").forEach(btn => {
        btn.classList.remove("active");
    });

    button.classList.add("active");
}

function addToCart(id) {
    const product = products.find(p => p.id === id);
    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCart();
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCart();
}

function updateCart() {
    const cartItems = document.getElementById("cart-items");
    const totalElement = document.getElementById("total");
    const countElement = document.getElementById("cart-count");

    cartItems.innerHTML = "";

    cart.forEach(item => {
        cartItems.innerHTML += `
            <div class="cart-item">
                <span>${item.name} x ${item.quantity}</span>
                <span>${item.price * item.quantity} DH</span>
                <button onclick="removeFromCart(${item.id})">
                    Supprimer
                </button>
            </div>
        `;
    });

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    totalElement.textContent = total;
    countElement.textContent = cart.reduce(
        (sum, item) => sum + item.quantity, 0
    );
}

function toggleCart() {
    document.getElementById("cart").classList.toggle("active");
}

function checkout() {
    const message = document.getElementById("message");

    if (cart.length === 0) {
        message.textContent = "Votre panier est vide !";
        return;
    }

    message.textContent = "Merci pour votre commande !";
    cart = [];
    updateCart();
}

displayProducts();
