// 1. Premium Expanded Menu Data (40 Items)
const menuData = [
    // Soups & Salads
    { id: 1, title: "Royal Tomato Shorba", category: "soups_salads", price: 210, img: "assets/images/royal_tomato_shorba.png", desc: "Classic spiced tomato soup with fresh coriander and toasted cumin." },
    { id: 2, title: "Burnt Garlic Manchow", category: "soups_salads", price: 235, img: "assets/images/burnt_garlic_manchow.png", desc: "Wok-fried vegetable soup with crispy noodles and smoke-charred garlic." },
    { id: 3, title: "Greek Feta Kachumber", category: "soups_salads", price: 245, img: "assets/images/greek_feta_kachumber.png", desc: "Indian kachumber with a Mediterranean twist of creamy sheep feta." },
    
    // Tandoori Specials
    { id: 5, title: "Kashmiri Paneer Tikka", category: "tandoori", price: 385, img: "assets/images/kashmiri_paneer_tikka.png", desc: "Saffron infused cottage cheese, slow-charred in our signature clay oven." },
    { id: 6, title: "Malai Broccoli Royale", category: "tandoori", price: 365, img: "assets/images/malai_broccoli_royale.png", desc: "Fresh broccoli florets marinated in a silky cardamom and cream emulsion." },
    { id: 8, title: "Old Delhi Dahi Sholey", category: "tandoori", price: 375, img: "assets/images/old_delhi_dahi_sholey.png", desc: "Thick hung yogurt and sweet bell pepper stuffed bread rolls, crispy fried." },
    { id: 9, title: "Pesto Hara Bhara", category: "tandoori", price: 325, img: "assets/images/pesto_hara_bhara.png", desc: "Spinach and emerald pea cutlets with a hint of basil pesto." },

    // Royal Curries
    { id: 10, title: "24-Hour Dal Makhani", category: "curries", price: 475, img: "assets/images/dal_makhani.png", desc: "Legacy recipe of black lentils slow-cooked overnight with white butter." },
    { id: 11, title: "Paneer Pasanda Lababdar", category: "curries", price: 495, img: "assets/images/paneer_pasanda_lababdar.png", desc: "Stuffed paneer layers in a rich and aromatic lucknawi gravy." },
    { id: 12, title: "Saffron Shahi Paneer", category: "curries", price: 465, img: "assets/images/saffron_shahi_paneer.png", desc: "Royalty in a bowl—tender paneer in a golden saffron-cashew sauce." },
    { id: 13, title: "Kadhai Paneer Angara", category: "curries", price: 455, img: "assets/images/kadhai_paneer_angara.png", desc: "Smoky cottage cheese cubes tossed with pounded coriander and chillies." },
    { id: 15, title: "Royal Malai Kofta", category: "curries", price: 485, img: "assets/images/royal_malai_kofta.png", desc: "Nargisi vegetable dumplings floating in a velvet smooth nut gravy." },

    // Rice & Breads
    { id: 18, title: "Awadhi Dum Biryani", category: "rice_breads", price: 545, img: "assets/images/awadhi_dum_biryani.png", desc: "Scented long-grain rice slow-cooked under 'Dum' with exotic herbs." },
    { id: 21, title: "Signature Garlic Naan", category: "rice_breads", price: 105, img: "assets/images/garlic_naan.png", desc: "Double-kneaded dough with hand-pressed garlic and cultured butter." },
    { id: 22, title: "Stuffed Amritsari Kulcha", category: "rice_breads", price: 135, img: "assets/images/stuffed_amritsari_kulcha.png", desc: "Layered bread with spiced potato and pomegranate seeds." },

    // Sweets
    { id: 25, title: "Kesari Mango Lassi", category: "desserts", price: 195, img: "assets/images/mango_lassi.png", desc: "Velvety mango and yogurt blend topped with pistachio slivers." },
    { id: 27, title: "Rose Petal Gulab Jamun", category: "desserts", price: 265, img: "https://images.unsplash.com/photo-1593361099195-076135899981?auto=format&fit=crop&q=80&w=1000", desc: "Milk-solid spheres doused in rose and cardamom-infused syrup." },
    { id: 28, title: "Banarasi Shahi Tukda", category: "desserts", price: 285, img: "https://images.unsplash.com/photo-1626132646522-386f68c74a3f?auto=format&fit=crop&q=80&w=1000", desc: "Ghee-fried bread soaked in cardamom rabri and gold leaf." }
];

// 2. State Management
let cart = []; // Current round
let orderHistory = []; // Already placed items
let userInfo = { name: "", table: "" };

// 3. DOM Elements
const menuGrid = document.getElementById('menu-grid');
const categoryBtns = document.querySelectorAll('.category-btn');
const cartSidebar = document.getElementById('cart-sidebar');
const cartToggle = document.getElementById('cart-toggle');
const closeCart = document.getElementById('close-cart');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotalElement = document.getElementById('cart-total');
const cartCountElement = document.querySelector('.cart-count');
const header = document.getElementById('header');

const checkinOverlay = document.getElementById('checkin-overlay');
const checkinForm = document.getElementById('checkin-form');
const checkoutModal = document.getElementById('checkout-modal');
const openCheckoutBtn = document.getElementById('open-checkout');
const closeCheckout = document.getElementById('close-checkout');
const payOptions = document.querySelectorAll('.pay-option');
const paymentDetails = document.getElementById('payment-details-form');
const finalPayBtn = document.getElementById('final-pay-btn');
const receiptModal = document.getElementById('receipt-modal');
const receiptContent = document.getElementById('receipt-content');

// 4. Initial Render
function renderMenu(items) {
    menuGrid.innerHTML = items.map(item => `
        <div class="menu-item glass" data-id="${item.id}">
            <div class="item-img-container">
                <img src="${item.img}" alt="${item.title}" class="item-img" onerror="this.src='https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=500'">
            </div>
            <div class="item-info">
                <div class="item-header">
                    <h3>${item.title}</h3>
                    <span class="item-price">₹${item.price}</span>
                </div>
                <p class="item-desc">${item.desc}</p>
                <button class="add-btn" onclick="addToCart(${item.id})">
                    <i class="fas fa-plus"></i> Add to Cart
                </button>
            </div>
        </div>
    `).join('');
}

// 5. Filter Logic
categoryBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        categoryBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const category = btn.dataset.category;
        const filtered = category === 'all' ? menuData : menuData.filter(i => i.category === category);
        renderMenu(filtered);
    });
});

// 6. Check-in Logic
checkinForm.addEventListener('submit', (e) => {
    e.preventDefault();
    userInfo.name = document.getElementById('user-name').value;
    userInfo.table = document.getElementById('table-number').value;
    checkinOverlay.classList.add('hidden');
    renderMenu(menuData);
    
    document.querySelector('.hero h1').innerText = `Namaste, ${userInfo.name}!`;
    document.querySelector('.hero p').innerText = `Table #${userInfo.table} • At your service.`;
});

// 7. Cart & Ordering Logic
function addToCart(id) {
    const item = menuData.find(i => i.id === id);
    const cartItem = cart.find(i => i.id === id);
    if (cartItem) cartItem.quantity++;
    else cart.push({ ...item, quantity: 1 });
    
    updateUI();
    toggleCart(true);

    const btn = event.currentTarget;
    const originalContent = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-check"></i> Added';
    btn.style.background = '#059669';
    setTimeout(() => {
        btn.innerHTML = originalContent;
        btn.style.background = '';
    }, 1000);
}

function updateQuantity(id, delta) {
    const item = cart.find(i => i.id === id);
    if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) cart = cart.filter(i => i.id !== id);
    }
    updateUI();
}

// "Send to Kitchen" logic
function sendToKitchen() {
    if (cart.length === 0) return alert("Nothing in cart to order!");
    
    // Add current cart to order history
    cart.forEach(cartItem => {
        const historyItem = orderHistory.find(h => h.id === cartItem.id);
        if (historyItem) historyItem.quantity += cartItem.quantity;
        else orderHistory.push({ ...cartItem });
    });
    
    cart = []; // Reset current cart
    updateUI();
    alert("Ordered! Sending items to the royal kitchen...");
    toggleCart(false);
}

// Global Order Button
openCheckoutBtn.addEventListener('click', () => {
    if (cart.length > 0) {
        if (confirm("You have items in your cart. Send them to kitchen first?")) {
            sendToKitchen();
        }
    }
    if (orderHistory.length === 0) return alert("Please place an order before checking out.");
    
    checkoutModal.classList.add('open');
    cartSidebar.classList.remove('open');
    renderCheckoutSummary();
});

function updateUI() {
    // Current Cart Items
    cartItemsContainer.innerHTML = cart.length > 0 ? `
        <div class="cart-section-title">In Your Cart</div>
        ${cart.map(item => `
            <div class="cart-item round-item">
                <img src="${item.img}" class="cart-item-img">
                <div class="cart-item-details">
                    <h4>${item.title}</h4>
                    <div class="cart-item-price">₹${item.price * item.quantity}</div>
                    <div class="quantity-controls">
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                        <span>${item.quantity}</span>
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    </div>
                </div>
            </div>
        `).join('')}
        <button class="btn btn-primary w-full" onclick="sendToKitchen()" style="margin-top: 1rem;">Confirm & Send to Kitchen</button>
    ` : '<p style="text-align:center; padding: 2rem;">Discover more from our menu.</p>';

    // Order History in Cart Sidebar
    if (orderHistory.length > 0) {
        cartItemsContainer.innerHTML += `
            <div class="cart-section-title" style="margin-top: 2rem;">Already Ordered</div>
            ${orderHistory.map(item => `
                <div class="cart-item history-item" style="opacity: 0.7;">
                    <img src="${item.img}" class="cart-item-img">
                    <div class="cart-item-details">
                        <h4>${item.title}</h4>
                        <div class="cart-item-price">Qty: ${item.quantity}</div>
                    </div>
                    <div class="status-badge"><i class="fas fa-utensils"></i> Cooked</div>
                </div>
            `).join('')}
        `;
    }

    const subtotal = orderHistory.reduce((sum, i) => sum + (i.price * i.quantity), 0);
    cartTotalElement.innerText = `₹${subtotal}`;
    
    const cartCount = cart.reduce((sum, i) => sum + i.quantity, 0);
    cartCountElement.innerText = cartCount;
    if (cartCount > 0) cartCountElement.classList.add('pulse');
    else cartCountElement.classList.remove('pulse');
}

// 8. Final Checkout & Billing
function renderCheckoutSummary() {
    const subtotal = orderHistory.reduce((sum, i) => sum + (i.price * i.quantity), 0);
    const gst = Math.round(subtotal * 0.05);
    const total = subtotal + gst;
    
    document.getElementById('order-summary-list').innerHTML = orderHistory.map(i => `
        <div class="receipt-item">
            <span>${i.title} x ${i.quantity}</span>
            <span>₹${i.price * i.quantity}</span>
        </div>
    `).join('');
    
    document.getElementById('bill-subtotal').innerText = `₹${subtotal}`;
    document.getElementById('bill-gst').innerText = `₹${gst}`;
    document.getElementById('bill-total').innerText = `₹${total}`;
}

closeCheckout.addEventListener('click', () => checkoutModal.classList.remove('open'));

payOptions.forEach(opt => {
    opt.addEventListener('click', () => {
        payOptions.forEach(o => o.classList.remove('active'));
        opt.classList.add('active');
        paymentDetails.classList.remove('hidden');
    });
});

finalPayBtn.addEventListener('click', () => {
    const phone = document.getElementById('bill-phone').value;
    if (!phone) return alert("Please enter a phone number for the digital bill.");

    const subtotal = orderHistory.reduce((sum, i) => sum + (i.price * i.quantity), 0);
    const gst = Math.round(subtotal * 0.05);
    const total = subtotal + gst;
    const paymentMethod = document.querySelector('.pay-option.active').dataset.method.toUpperCase();
    
    // 1. Show Processing Animation
    finalPayBtn.disabled = true;
    finalPayBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing & Sending Bill...';
    
    setTimeout(() => {
        // 2. Generate Receipt Content
        const now = new Date();
        receiptContent.innerHTML = `
            <div class="receipt-header">
                <h2 style="font-family:'Playfair Display', serif">SAFFRON SOUL</h2>
                <p>123 Royal Gastronomy Pk, New Delhi</p>
                <p>Table No: ${userInfo.table} | Order #SS-${Math.floor(Math.random()*9000)+1000}</p>
                <p>${now.toLocaleDateString()} ${now.toLocaleTimeString()}</p>
            </div>
            <div class="receipt-body">
                <p><strong>Customer: ${userInfo.name}</strong></p>
                <div style="border-bottom: 2px dashed #eee; margin: 10px 0;"></div>
                ${orderHistory.map(i => `
                    <div class="receipt-item">
                        <span>${i.title} x ${i.quantity}</span>
                        <span>₹${i.price * i.quantity}</span>
                    </div>
                `).join('')}
            </div>
            <div class="receipt-total">
                <div class="receipt-item"><span>Subtotal:</span><span>₹${subtotal}</span></div>
                <div class="receipt-item"><span>GST (5%):</span><span>₹${gst}</span></div>
                <div class="receipt-item" style="font-weight:bold; font-size:1.2rem; color:#0c0a09"><span>Total:</span><span>₹${total}</span></div>
            </div>
            <div class="receipt-footer">
                <p>Payment Mode: ${paymentMethod}</p>
                <h4 style="color:#059669"><i class="fas fa-check-circle"></i> Digital Bill Sent to ${phone}</h4>
                <h3>Thank You for Dining with Us!</h3>
            </div>
        `;

        // 3. Genuinely open WhatsApp with Receipt Text
        const billText = `*SAFFRON SOUL - DIGITAL RECEIPT*%0A----------------------------%0A*Customer:* ${userInfo.name}%0A*Table:* ${userInfo.table}%0A*Date:* ${now.toLocaleDateString()}%0A----------------------------%0A${orderHistory.map(i => `• ${i.title} x ${i.quantity} - ₹${i.price * i.quantity}`).join('%0A')}%0A----------------------------%0A*Subtotal:* ₹${subtotal}%0A*GST (5%):* ₹${gst}%0A*GRAND TOTAL:* ₹${total}%0A----------------------------%0A*Payment Mode:* ${paymentMethod}%0A%0A_Thank you for dining with us!_`;
        
        const waLink = `https://wa.me/91${phone}?text=${billText}`;
        window.open(waLink, '_blank');

        checkoutModal.classList.remove('open');
        receiptModal.classList.add('open');
    }, 2000); // 2 second mock API delay
});

// 9. UI Transitions
function toggleCart(force) {
    if (force === true) cartSidebar.classList.add('open');
    else if (force === false) cartSidebar.classList.remove('open');
    else cartSidebar.classList.toggle('open');
}

cartToggle.addEventListener('click', () => toggleCart());
closeCart.addEventListener('click', () => toggleCart());

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
});

// Initial
renderMenu(menuData);
updateUI();
