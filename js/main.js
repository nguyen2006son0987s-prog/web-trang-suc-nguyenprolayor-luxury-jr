let cart = JSON.parse(localStorage.getItem('cart')) || [];

function renderCollections() {
  const grid = document.getElementById("collection-grid");
  if (!grid) return;
  grid.innerHTML = collections.map(c => `
    <div class="group relative h-64 overflow-hidden cursor-pointer shadow-md">
      <img src="${c.img}" class="col-img w-full h-full object-cover transition duration-700 group-hover:scale-110" onerror="this.src='https://via.placeholder.com/400x300?text=Collection'">
      <div class="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition"></div>
      <div class="absolute bottom-6 left-0 right-0 text-center text-white">
        <h3 class="text-2xl font-serif font-bold mb-1">${c.title}</h3>
        <p class="text-sm opacity-80 mb-2">${c.desc}</p>
        <span class="border-b border-gold text-xs uppercase tracking-widest pb-1">Xem ngay</span>
      </div>
    </div>
  `).join("");
}

function renderProducts() {
  const grid = document.getElementById("product-grid");
  if (!grid) return;
  grid.innerHTML = products.map(p => `
    <div class="product-card group cursor-pointer">
      <div class="relative overflow-hidden mb-4 bg-gray-100 aspect-[4/5]">
        <img src="${p.img}" class="product-img w-full h-full object-cover transition duration-700 group-hover:scale-110" onerror="this.src='https://via.placeholder.com/300x400?text=Product'">
        <button onclick="addToCart(${p.id})" class="btn-add absolute bottom-4 left-1/2 bg-white text-dark px-6 py-3 text-xs font-bold uppercase tracking-widest hover:bg-gold hover:text-white transition-all shadow-lg opacity-0 transform translate-y-4 -translate-x-1/2 w-[80%] group-hover:translate-y-0 group-hover:opacity-100">Thêm vào giỏ</button>
      </div>
      <h3 class="font-serif text-lg group-hover:text-gold transition truncate text-center">${p.name}</h3>
      <p class="text-gold font-bold mt-1 text-sm text-center">${formatMoney(p.price)}</p>
    </div>
  `).join("");
}

function addToCart(id) {
    const product = products.find(p => p.id === id);
    const existingItem = cart.find(item => item.id === id);
    if (existingItem) existingItem.quantity += 1;
    else cart.push({ ...product, quantity: 1 });
    saveCart();
    updateCartCount();
    showToast(`Đã thêm "${product.name}"`);
}

function updateCartCount() {
    const countEl = document.getElementById('cart-count');
    if (countEl) {
        const totalQty = cart.reduce((sum, item) => sum + item.quantity, 0);
        countEl.innerText = totalQty;
        if (totalQty > 0) countEl.classList.remove('hidden'); else countEl.classList.add('hidden');
    }
}

function saveCart() { localStorage.setItem('cart', JSON.stringify(cart)); }
function formatMoney(amount) { return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount); }

function showToast(msg) {
    const toast = document.getElementById("toast");
    const msgEl = document.getElementById("toast-msg");
    if (toast && msgEl) { msgEl.innerText = msg; toast.classList.remove("translate-x-[200%]"); setTimeout(() => toast.classList.add("translate-x-[200%]"), 3000); }
}

function initSearch() {
    const searchBtn = document.getElementById('search-btn');
    const modal = document.getElementById('search-modal');
    const closeBtn = document.getElementById('close-search');
    const input = document.getElementById('search-input');
    const resultsContainer = document.getElementById('search-results');

    if (!searchBtn || !modal) return;

    searchBtn.addEventListener('click', (e) => {
        e.preventDefault();
        modal.classList.remove('hidden');
        setTimeout(() => modal.classList.remove('opacity-0'), 10);
        input.focus(); 
    });

    const closeModal = () => {
        modal.classList.add('opacity-0');
        setTimeout(() => modal.classList.add('hidden'), 300);
    };
    closeBtn.addEventListener('click', closeModal);
    
    input.addEventListener('input', (e) => {
        const keyword = e.target.value.toLowerCase().trim();
        resultsContainer.innerHTML = ''; 

        if (keyword.length === 0) return;

        const foundProducts = products.filter(p => p.name.toLowerCase().includes(keyword));

        if (foundProducts.length === 0) {
            resultsContainer.innerHTML = '<p class="text-gray-400 text-center italic">Không tìm thấy sản phẩm nào.</p>';
        } else {
            foundProducts.forEach(p => {
                const item = document.createElement('div');
                item.className = 'flex items-center bg-white p-3 rounded shadow cursor-pointer hover:bg-gray-100 transition';
                item.innerHTML = `
                    <img src="${p.img}" class="w-12 h-12 object-cover rounded mr-4">
                    <div class="flex-grow text-left">
                        <h4 class="font-bold text-dark text-sm">${p.name}</h4>
                        <p class="text-gold text-xs font-bold">${formatMoney(p.price)}</p>
                    </div>
                    <button class="text-xs bg-dark text-white px-3 py-1 rounded uppercase font-bold hover:bg-gold">Thêm</button>
                `;
                item.addEventListener('click', () => {
                    addToCart(p.id);
                    closeModal();
                });
                resultsContainer.appendChild(item);
            });
        }
    });
}

document.addEventListener("DOMContentLoaded", () => {
  renderCollections();
  renderProducts();
  updateCartCount();
  updateUserInfo(); 
  initSearch(); 
});