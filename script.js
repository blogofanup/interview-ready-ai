// --- Data ---
const PRODUCTS = [
    {
        id: 1,
        name: "AI Resume Kit",
        price: 499,
        originalPrice: 999,
        description: "ATS-Optimized templates that get past the bots. Includes prompt guides for ChatGPT.",
        image: "AI Resume Kit.jpeg",
        category: "Resume",
        icon: "file-text"
    },
    {
        id: 2,
        name: "Cover Letter Generator Pack",
        price: 299,
        originalPrice: 599,
        description: "Plug-and-play templates for every industry. Stop writing from scratch.",
        image: "Cover Letter Generator Pack.jpeg",
        category: "Writing",
        icon: "mail"
    },
    {
        id: 3,
        name: "LinkedIn Optimization Kit",
        price: 399,
        originalPrice: 799,
        description: "Turn your profile into a recruiter magnet. Headlines, bios, and feature section templates.",
        image: "LinkedIn Optimization Kit.jpeg",
        category: "Social",
        icon: "linkedin"
    },
    {
        id: 4,
        name: "Interview Answer Vault",
        price: 599,
        originalPrice: 1299,
        description: "100+ Proven answers to the toughest behavioral and technical questions.",
        image: "Interview Answer Vault.jpeg",
        category: "Prep",
        icon: "message-square"
    },
    {
        id: 5,
        name: "Job Outreach Script Bundle",
        price: 349,
        originalPrice: 699,
        description: "Copy-paste scripts to DM recruiters and hiring managers without being awkward.",
        image: "Job Outreach Script Bundle.jpeg",
        category: "Networking",
        icon: "trending-up"
    }
];

const BUNDLE = {
    id: 'bundle',
    name: 'All-in-One Bundle',
    price: 1299,
    image: 'bundle_placeholder', // handled specially in rendering
    description: 'Complete Job Seeker Toolkit'
};

// --- State ---
let cart = [];
let isCartOpen = false;
let user = null;
let verificationCode = null;
let pendingUser = null; // Temp storage during signup

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    lucide.createIcons();
    renderCart(); // Init empty cart state
    checkSession();

    // Attach Checkout Event Listener
    const checkoutBtn = document.querySelector('#cart-footer button');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', handleCheckout);
    }
});

// --- Auth Functions ---

function openAuthModal(mode) {
    const modal = document.getElementById('auth-modal');
    modal.classList.remove('hidden');
    switchAuthMode(mode);
}

function closeAuthModal() {
    const modal = document.getElementById('auth-modal');
    modal.classList.add('hidden');
}

function switchAuthMode(mode) {
    // Hide all views
    ['login-view', 'signup-view', 'verify-view'].forEach(id => {
        document.getElementById(id).classList.add('hidden');
    });

    // Show requested view
    const viewId = mode + '-view';
    const view = document.getElementById(viewId);
    if(view) {
        view.classList.remove('hidden');
    }
    lucide.createIcons();
}

function handleLogin(e) {
    e.preventDefault();
    // Simulate login
    const email = e.target.querySelector('input[type="email"]').value;
    // In a real app, this would be an API call
    loginUser({ name: "User", email: email });
    closeAuthModal();
    showToast("Logged in successfully!");
}

function handleSignup(e) {
    e.preventDefault();
    const name = document.getElementById('signup-name').value;
    const email = document.getElementById('signup-email').value;

    // Simulate sending verification code
    verificationCode = Math.floor(100000 + Math.random() * 900000).toString();
    pendingUser = { name, email };
    
    // Show email verify view
    document.getElementById('verify-email-display').innerText = email;
    switchAuthMode('verify');
    
    // Simulate email arrival
    setTimeout(() => {
        alert(`Your verification code is: ${verificationCode}`);
    }, 1000);
}

function handleVerify(e) {
    e.preventDefault();
    const codeInput = document.getElementById('verify-code-input').value;
    
    if (codeInput === verificationCode) {
        loginUser(pendingUser);
        closeAuthModal();
        showToast("Account verified & logged in!");
        pendingUser = null;
        verificationCode = null;
    } else {
        alert("Invalid verification code. Please try again.");
    }
}

function loginUser(userData) {
    user = userData;
    updateAuthUI();
    // Persist session
    localStorage.setItem('ira_user', JSON.stringify(user));
}

function logout() {
    user = null;
    updateAuthUI();
    localStorage.removeItem('ira_user');
    showToast("Logged out successfully");
}

function checkSession() {
    const savedUser = localStorage.getItem('ira_user');
    if (savedUser) {
        user = JSON.parse(savedUser);
        updateAuthUI();
    }
}

function updateAuthUI() {
    const authDesktop = document.getElementById('auth-desktop');
    const userDesktop = document.getElementById('user-desktop');
    const userNameDisplay = document.getElementById('user-name-display');
    const authMobile = document.getElementById('auth-mobile');
    const userMobile = document.getElementById('user-mobile');
    const mobileUserName = userMobile.querySelector('.mobile-user-name');

    if (user) {
        // Desktop
        authDesktop.classList.add('hidden');
        userDesktop.classList.remove('hidden');
        userNameDisplay.innerText = `Hi, ${user.name.split(' ')[0]}`; // First name only

        // Mobile
        authMobile.classList.add('hidden');
        userMobile.classList.remove('hidden');
        mobileUserName.innerText = `Hi, ${user.name}`;
    } else {
        // Desktop
        authDesktop.classList.remove('hidden');
        userDesktop.classList.add('hidden');

        // Mobile
        authMobile.classList.remove('hidden');
        userMobile.classList.add('hidden');
    }
}

// --- Rendering Functions ---
function renderProducts() {
    const grid = document.getElementById('product-grid');
    if (!grid) return;

    grid.innerHTML = PRODUCTS.map(product => `
        <div class="product-card">
            <div class="product-image-container">
                <img 
                    src="${product.image}" 
                    alt="${product.name}"
                    onerror="this.onerror=null; this.parentElement.innerHTML='<div style=\\'width:100%; height:100%; display:flex; flex-direction:column; align-items:center; justify-content:center; background:#f0f9ff; color:#60a5fa;\\'><i data-lucide=\\'${product.icon}\\' style=\\'width:4rem; height:4rem; margin-bottom:0.5rem;\\'></i><span style=\\'font-size:0.875rem; font-weight:600; color:#1e3a8a;\\'>${product.name}</span></div>'; lucide.createIcons();"
                />
                <div class="category-tag">${product.category}</div>
            </div>
            
            <div class="product-details">
                <h3>${product.name}</h3>
                <p>${product.description}</p>
                
                <div class="product-footer">
                    <div class="price-block">
                        <span class="old-price">₹${product.originalPrice}</span>
                        <span class="price">₹${product.price}</span>
                    </div>
                    <button 
                        onclick="addToCart(${product.id})"
                        class="add-btn"
                        aria-label="Add to cart"
                    >
                        <i data-lucide="plus"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
    
    // Re-run icons for newly added content
    lucide.createIcons(); 
}

function renderCart() {
    const container = document.getElementById('cart-items-container');
    const footer = document.getElementById('cart-footer');
    const badgeDesktop = document.getElementById('cart-badge-desktop');
    const badgeMobile = document.getElementById('cart-badge-mobile');
    const totalEl = document.getElementById('cart-total');

    // Update Badges
    const totalCount = cart.reduce((acc, item) => acc + item.quantity, 0);
    
    if (badgeDesktop) {
        if (totalCount > 0) {
            badgeDesktop.innerText = totalCount;
            badgeDesktop.classList.remove('hidden');
        } else {
            badgeDesktop.classList.add('hidden');
        }
    }
    
    if (badgeMobile) {
        if (totalCount > 0) {
            badgeMobile.classList.remove('hidden');
        } else {
            badgeMobile.classList.add('hidden');
        }
    }

    // Update Content
    if (cart.length === 0) {
        container.innerHTML = `
            <div class="empty-cart">
                <i data-lucide="shopping-cart"></i>
                <p>Your cart is empty.</p>
                <button onclick="toggleCart()">Start Shopping</button>
            </div>
        `;
        footer.classList.add('hidden');
    } else {
        container.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="item-img ${item.id === 'bundle' ? 'bundle-img' : ''}">
                    ${item.id === 'bundle' 
                        ? 'ALL IN ONE'
                        : `<img src="${item.image}" alt="${item.name}" onerror="this.style.display='none'; this.parentNode.style.display='flex'; this.parentNode.style.alignItems='center'; this.parentNode.style.justifyContent='center'; this.parentNode.innerText='Img';">`
                    }
                </div>

                <div class="item-details">
                    <div class="item-header">
                        <h3 class="item-title">${item.name}</h3>
                        <p class="item-price">₹${item.price * item.quantity}</p>
                    </div>
                    
                    <div class="item-controls">
                        <div class="qty-selector">
                            <button onclick="updateQuantity('${item.id}', ${item.quantity - 1})" class="qty-btn" ${item.quantity <= 1 ? 'disabled' : ''}>
                                <i data-lucide="minus" style="width:12px; height:12px;"></i>
                            </button>
                            <span class="qty-val">${item.quantity}</span>
                            <button onclick="updateQuantity('${item.id}', ${item.quantity + 1})" class="qty-btn">
                                <i data-lucide="plus" style="width:12px; height:12px;"></i>
                            </button>
                        </div>

                        <button onclick="removeFromCart('${item.id}')" class="remove-btn">
                            <i data-lucide="trash-2" style="width:14px; height:14px; margin-right:4px;"></i> Remove
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
        
        // Calculate Total
        const total = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
        totalEl.innerText = `₹${total}`;
        footer.classList.remove('hidden');
    }

    lucide.createIcons();
}

// --- Actions ---

function handleCheckout() {
    if (cart.length === 0) return;
    
    if (!user) {
        alert("Please log in or sign up to complete your purchase.");
        openAuthModal('login');
        return;
    }

    const total = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    alert(`Proceeding to secure payment gateway for ₹${total}...\n\n(User: ${user.email})`);
}

function addToCart(productId) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;
    addItemToState(product);
}

function addBundleToCart() {
    addItemToState(BUNDLE);
}

function addItemToState(product) {
    const existingItem = cart.find(item => item.id === product.id);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    renderCart();
    showToast(`${product.name} added to cart!`);
    openCart();
}

function removeFromCart(id) {
    // Convert id to number if possible (for products), else keep string (for bundle)
    const compareId = isNaN(id) ? id : parseInt(id);
    cart = cart.filter(item => item.id !== compareId);
    renderCart();
}

function updateQuantity(id, newQty) {
    if (newQty < 1) return;
    const compareId = isNaN(id) ? id : parseInt(id);
    const item = cart.find(i => i.id === compareId);
    if (item) {
        item.quantity = newQty;
        renderCart();
    }
}

// --- UI Interactions ---

function toggleCart() {
    isCartOpen = !isCartOpen;
    const sidebar = document.getElementById('cart-sidebar');
    const overlay = document.getElementById('cart-overlay');
    
    if (isCartOpen) {
        sidebar.classList.remove('closed');
        overlay.classList.remove('hidden');
    } else {
        sidebar.classList.add('closed');
        overlay.classList.add('hidden');
    }
}

function openCart() {
    if (!isCartOpen) toggleCart();
}

function toggleMobileMenu() {
    const menu = document.getElementById('mobile-menu');
    const icon = document.getElementById('menu-icon');
    
    if (menu.classList.contains('hidden')) {
        menu.classList.remove('hidden');
        icon.setAttribute('data-lucide', 'x');
    } else {
        menu.classList.add('hidden');
        icon.setAttribute('data-lucide', 'menu');
    }
    lucide.createIcons();
}

function showToast(message) {
    const toast = document.getElementById('toast');
    const msgEl = document.getElementById('toast-message');
    
    msgEl.innerText = message;
    toast.classList.remove('hidden');
    
    // Reset animation
    toast.style.animation = 'none';
    toast.offsetHeight; /* trigger reflow */
    toast.style.animation = 'bounceIn 0.5s ease';
    
    setTimeout(() => {
        toast.classList.add('hidden');
    }, 3000);
}