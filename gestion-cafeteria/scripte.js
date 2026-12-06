
const produits = [
    {
        id: 1,
        nom: "Classic Burger",
        categorie: "Food",
        prix: 35,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=700",
        description: "Burger savoureux avec des ingrédients frais."
    },
    {
        id: 2,
        nom: "Italian Pizza",
        categorie: "Food",
        prix: 45,
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=700&q=80",
        description: "Une pizza généreuse et délicieuse."
    },
    {
        id: 3,
        nom: "Fresh Orange",
        categorie: "Drinks",
        prix: 15,
        image: "https://images.unsplash.com/photo-1613478223719-2ab802602423?w=700",
        description: "Jus d'orange frais et naturel."
    },
    {
        id: 4,
        nom: "Cappuccino",
        categorie: "Drinks",
        prix: 18,
        image: "https://images.unsplash.com/photo-1534778101976-62847782c213?w=700",
        description: "Un café crémeux et réconfortant."
    },
    {
        id: 5,
        nom: "Chocolate Cake",
        categorie: "Desserts",
        prix: 22,
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=700",
        description: "Un dessert riche en chocolat."
    },
    {
        id: 6,
        nom: "Pancakes",
        categorie: "Desserts",
        prix: 28,
        image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=700",
        description: "Pancakes moelleux avec garniture."
    }
];

let panier = [];

function afficherProduits(liste) {
    const container = document.getElementById("products");
    container.innerHTML = "";

    liste.forEach(p => {
        container.innerHTML += `
            <article class="product">
                <img src="${p.image}" alt="${p.nom}">
                <div class="product-info">
                    <small>${p.categorie.toUpperCase()}</small>
                    <h3>${p.nom}</h3>
                    <p>${p.description}</p>
                    <div class="product-bottom">
                        <span class="price">${p.prix} DH</span>
                        <button class="add-btn" onclick="ajouter(${p.id})">
                            + Ajouter
                        </button>
                    </div>
                </div>
            </article>
        `;
    });
}

function filterProducts(categorie, bouton) {
    document.querySelectorAll(".category").forEach(b => {
        b.classList.remove("active");
    });

    bouton.classList.add("active");

    const resultat = categorie === "Tous"
        ? produits
        : produits.filter(p => p.categorie === categorie);

    afficherProduits(resultat);
}

function ajouter(id) {
    const produit = produits.find(p => p.id === id);
    panier.push(produit);
    afficherPanier();
}

function afficherPanier() {
    const container = document.getElementById("cart-items");
    container.innerHTML = "";

    let total = 0;

    panier.forEach((p, index) => {
        total += p.prix;

        container.innerHTML += `
            <div class="cart-item">
                <div>
                    <strong>${p.nom}</strong><br>
                    <small>${p.prix} DH</small>
                </div>
                <button class="remove-btn" onclick="supprimer(${index})">
                    Supprimer
                </button>
            </div>
        `;
    });

    document.getElementById("total").textContent = total;
    document.getElementById("cart-count").textContent = panier.length;
}

function supprimer(index) {
    panier.splice(index, 1);
    afficherPanier();
}

function toggleCart() {
    document.getElementById("cart").classList.toggle("show");
}

function checkout() {
    const message = document.getElementById("message");

    if (panier.length === 0) {
        message.textContent = "Votre panier est vide.";
        return;
    }

    message.textContent = "Commande validée avec succès !";
    panier = [];
    afficherPanier();
}

afficherProduits(produits);
