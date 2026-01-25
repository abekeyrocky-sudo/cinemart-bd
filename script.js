import { db, collection, getDocs, auth, provider, signInWithPopup, signOut, onAuthStateChanged } from './firebase-config.js';

const container = document.getElementById('product-container');

async function loadProducts() {
    try {
        const querySnapshot = await getDocs(collection(db, "products"));
        const products = [];
        querySnapshot.forEach((doc) => {
            products.push({ id: doc.id, ...doc.data() });
        });

        if (products.length === 0) {
            container.innerHTML = `<p class="col-span-full text-center text-slate-400">No products found yet.</p>`;
            return;
        }

        renderProducts(products);
    } catch (error) {
        console.error("Error:", error);
        container.innerHTML = `<p class="col-span-full text-center text-red-500">Failed to load data.</p>`;
    }
}

function renderProducts(products) {
    container.innerHTML = products.map(product => `
        <div class="bg-white rounded-[1.5rem] p-4 border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col h-full">
            
            <!-- Image Area -->
            <div class="relative h-48 rounded-2xl overflow-hidden bg-slate-50 mb-4">
                <img src="${product.image}" alt="${product.title}" 
                    class="w-full h-full object-cover group-hover:scale-110 transition duration-500">
                
                <!-- Featured Badge (Replit Style) -->
                <span class="absolute top-3 left-3 bg-primary text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                    Featured
                </span>
            </div>
            
            <!-- Content -->
            <div class="flex flex-col flex-grow">
                <h3 class="font-bold font-display text-slate-900 text-lg leading-tight mb-2 line-clamp-2">
                    ${product.title}
                </h3>
                <p class="text-slate-500 text-sm mb-4 line-clamp-2 flex-grow">
                    Official product with warranty. Best quality guaranteed.
                </p>
                
                <!-- Divider -->
                <div class="h-px w-full bg-slate-100 mb-4"></div>

                <!-- Footer: Price & Button -->
                <div class="flex items-center justify-between gap-3">
                    <div>
                        <p class="text-xs text-slate-400 font-medium uppercase">Price</p>
                        <p class="text-xl font-bold text-primary font-display">৳${product.price}</p>
                    </div>
                    
                    <a href="${product.link}" target="_blank" 
                       class="bg-primary hover:bg-blue-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition shadow-lg shadow-blue-500/20 flex items-center gap-2">
                       Buy Now <i class="fa-solid fa-arrow-up-right-from-square text-xs"></i>
                    </a>
                </div>
            </div>
        </div>
    `).join('');
}

loadProducts();

// Mobile Menu Toggle Logic
const menuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const icon = menuBtn.querySelector('i');

menuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
    
    // আইকন পরিবর্তন (Menu <-> X)
    if (mobileMenu.classList.contains('hidden')) {
        icon.classList.remove('fa-xmark');
        icon.classList.add('fa-bars');
    } else {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-xmark');
    }
});

// --- Login System Logic ---

const loginBtn = document.getElementById('login-btn');
const logoutBtn = document.getElementById('logout-btn');
const userProfile = document.getElementById('user-profile');
const userImg = document.getElementById('user-img');
const adminLink = document.getElementById('admin-link');

// ১. লগইন বাটনে ক্লিক করলে
loginBtn.addEventListener('click', async () => {
    try {
        await signInWithPopup(auth, provider);
        // লগইন সফল হলে পেজ অটোমেটিক রিলোড হবে না, নিচের observer কাজ করবে
    } catch (error) {
        console.error("Login Failed:", error);
        alert("Login failed! Check console.");
    }
});

// ২. লগআউট বাটনে ক্লিক করলে
logoutBtn.addEventListener('click', async () => {
    try {
        await signOut(auth);
        alert("Logged out successfully!");
    } catch (error) {
        console.error("Logout Failed:", error);
    }
});

// ৩. ইউজার লগইন আছে কি না চেক করা (Real-time Listener)
onAuthStateChanged(auth, (user) => {
    if (user) {
        // যদি ইউজার লগইন থাকে
        loginBtn.classList.add('hidden');       // লগইন বাটন লুকাও
        userProfile.classList.remove('hidden'); // প্রোফাইল দেখাও
        userProfile.classList.add('flex');      // ফ্লেক্স অন করো
        userImg.src = user.photoURL;            // ইউজারের ছবি সেট করো
        adminLink.classList.remove('hidden');   // এডমিন বাটন দেখাও
    } else {
        // যদি ইউজার লগআউট থাকে
        loginBtn.classList.remove('hidden');    // লগইন বাটন দেখাও
        userProfile.classList.add('hidden');    // প্রোফাইল লুকাও
        userProfile.classList.remove('flex');
        adminLink.classList.add('hidden');      // এডমিন বাটন লুকাও
    }
});