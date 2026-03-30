// Liste des produits
const products = [
    { id: 1, name: "Couscous Traditionnel", description: "Semoule fine 1kg - Produit local", price: 450, category: "food", icon: "🍽️" },
    { id: 2, name: "Huile d'Olive Bio", description: "Huile d'olive extra vierge 1L", price: 1200, category: "food", icon: "🫒" },
    { id: 3, name: "Makrout aux Dattes", description: "Pâtisserie algérienne 500g", price: 650, category: "food", icon: "🍪" },
    { id: 4, name: "Djellaba Homme", description: "Djellaba en tissu premium", price: 3500, category: "fashion", icon: "👘" },
    { id: 5, name: "Casquette DZ", description: "Casquette brodée Algérie", price: 800, category: "fashion", icon: "🧢" },
    { id: 6, name: "Sac en Cuir", description: "Sac à main en cuir naturel", price: 2800, category: "fashion", icon: "👜" },
    { id: 7, name: "Tapis Kabyle", description: "Tapis fait main 120x180cm", price: 7500, category: "home", icon: "🏺" },
    { id: 8, name: "Théière Argentée", description: "Théière traditionnelle", price: 2200, category: "home", icon: "☕" },
    { id: 9, name: "Lampe Orientale", description: "Lampe en cuivre martelé", price: 1800, category: "home", icon: "💡" },
    { id: 10, name: "Smartphone", description: "Smartphone Android 128GB", price: 28000, category: "electronics", icon: "📱" },
    { id: 11, name: "Casque Audio", description: "Casque Bluetooth sans fil", price: 3800, category: "electronics", icon: "🎧" },
    { id: 12, name: "Montre Connectée", description: "Montre sport avec GPS", price: 4500, category: "electronics", icon: "⌚" }
];

let cart = [];
let currentFilter = "all";

// Charger le panier depuis localStorage
function loadCart() {
    const savedCart = localStorage.getItem("shopdCart");
    if (savedCart) {
        cart = JSON.parse(savedCart);
    }
    updateCartDisplay();
    updateCartCount();
}

// Sauvegarder le panier
function saveCart() {
    localStorage.setItem("shopdCart", JSON.stringify(cart));
}

// Ajouter au panier
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: 1,
            icon: product.icon
        });
    }
    
    saveCart();
    updateCartDisplay();
    updateCartCount();
    showNotification(`${product.name} ajouté au panier !`);
}

// Retirer du panier
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartDisplay();
    updateCartCount();
}

// Modifier la quantite
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            saveCart();
            updateCartDisplay();
            updateCartCount();
        }
    }
}

// Calculer le total
function calculateTotal() {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

// Mettre à jour l affichage du panier
function updateCartDisplay() {
    const cartList = document.getElementById("cartList");
    const totalAmount = document.getElementById("totalAmount");
    
    if (cart.length === 0) {
        cartList.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <p>Votre panier est vide</p>
                <small>Ajoutez des produits pour commencer</small>
            </div>
        `;
        totalAmount.textContent = "0";
        return;
    }
    
    cartList.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-info">
                <div class="cart-item-name">${item.icon} ${item.name}</div>
                <div class="cart-item-price">${item.price.toLocaleString()} DZD</div>
                <div class="cart-item-quantity">
                    <button onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="updateQuantity(${item.id}, 1)">+</button>
                </div>
            </div>
            <button class="remove-item" onclick="removeFromCart(${item.id})">
                <i class="fas fa-trash"></i>
            </button>
        </div>
    `).join("");
    
    totalAmount.textContent = calculateTotal().toLocaleString();
}

// Mettre à jour le compteur du panier
function updateCartCount() {
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    document.getElementById("cartCount").textContent = count;
}

// Afficher les produits
function displayProducts() {
    const productsContainer = document.getElementById("products");
    let filteredProducts = products;
    
    if (currentFilter !== "all") {
        filteredProducts = products.filter(p => p.category === currentFilter);
    }
    
    if (filteredProducts.length === 0) {
        productsContainer.innerHTML = `
            <div style="text-align: center; padding: 50px;">
                <i class="fas fa-box-open" style="font-size: 50px; color: #ccc;"></i>
                <p>Aucun produit trouvé</p>
            </div>
        `;
        return;
    }
    
    productsContainer.innerHTML = filteredProducts.map(product => `
        <div class="product">
            <div class="product-icon">${product.icon}</div>
            <h3>${product.name}</h3>
            <p>${product.description}</p>
            <div class="product-price">${product.price.toLocaleString()} <span>DZD</span></div>
            <button class="add-to-cart" onclick="addToCart(${product.id})">
                <i class="fas fa-shopping-cart"></i> Ajouter
            </button>
        </div>
    `).join("");
}

// Filtrer les produits
function filterProducts(category) {
    currentFilter = category;
    displayProducts();
    
    // Mettre a jour les boutons actifs
    document.querySelectorAll('.cat-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.textContent.includes(getCategoryName(category))) {
            btn.classList.add('active');
        }
    });
}

// Obtenir le nom de la catégorie
function getCategoryName(category) {
    const names = {
        'all': 'Tous',
        'food': 'Nourriture',
        'fashion': 'Mode',
        'home': 'Maison',
        'electronics': 'Électronique'
    };
    return names[category] || '';
}

// Ouvrir le panier
function openCart() {
    document.getElementById("cartModal").style.display = "flex";
    updateCartDisplay();
}

// Fermer le panier
function closeCart() {
    document.getElementById("cartModal").style.display = "none";
}

// Passer commande
function checkout() {
    if (cart.length === 0) {
        showNotification("Votre panier est vide !");
        return;
    }
    
    const total = calculateTotal();
    showNotification(`✅ Commande validée ! Total: ${total.toLocaleString()} DZD. Merci pour votre achat !`);
    cart = [];
    saveCart();
    updateCartDisplay();
    updateCartCount();
    closeCart();
}

// Afficher une notification
function showNotification(message) {
    const notification = document.createElement("div");
    notification.className = "notification";
    notification.innerHTML = message;
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: #1e6f3f;
        color: white;
        padding: 12px 24px;
        border-radius: 50px;
        z-index: 2000;
        animation: slideIn 0.3s ease;
        box-shadow: 0 4px 12px rgba(0,0,0,0.2);
    `;
    document.body.appendChild(notification);
    setTimeout(() => {
        notification.remove();
    }, 2500);
}

// Initialisation
document.addEventListener("DOMContentLoaded", () => {
    loadCart();
    displayProducts();
    
    // Ajouter les styles de notification
    const style = document.createElement("style");
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
    `;
    document.head.appendChild(style);
    
    // Fermer le modal en cliquant à l'extérieur
    window.onclick = function(event) {
        const modal = document.getElementById("cartModal");
        if (event.target === modal) {
            closeCart();
        }
    };
});