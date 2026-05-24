/* script.js */

// Ambil data keranjang dari localStorage
let cart = JSON.parse(localStorage.getItem('kpop_cart')) || [];

/* ==========================
   UPDATE JUMLAH CART DI NAVBAR
========================== */
function updateCartCount() {
    const cartLink = document.querySelector('a[href="keranjang.html"]');
    if (!cartLink) return;

    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);

    if (totalItems > 0) {
        cartLink.innerHTML = `Cart 🛒 (${totalItems})`;
    } else {
        cartLink.innerHTML = `Cart 🛒`;
    }
}

/* ==========================
   TOAST PESAN PRODUK MASUK CART
========================== */
function showCartToast(message) {
    let toast = document.getElementById('cart-toast');

    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'cart-toast';
        document.body.appendChild(toast);
    }

    toast.innerText = message;

    toast.classList.remove('show');
    void toast.offsetWidth;
    toast.classList.add('show');

    clearTimeout(window.cartToastTimer);
    window.cartToastTimer = setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

/* ==========================
   TOMBOL BUY NOW DI INDEX.HTML
========================== */
const buyButtons = document.querySelectorAll('.btn-buy');

if (buyButtons.length > 0) {
    buyButtons.forEach(button => {
        button.addEventListener('click', function () {
            const id = this.getAttribute('data-id');
            const name = this.getAttribute('data-name');
            const price = parseInt(this.getAttribute('data-price'));
            const image = this.getAttribute('data-image');

            const existingItem = cart.find(item => item.id === id);

            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({
                    id: id,
                    name: name,
                    price: price,
                    image: image,
                    quantity: 1
                });
            }

            localStorage.setItem('kpop_cart', JSON.stringify(cart));

            updateCartCount();

            showCartToast(`✅ ${name} berhasil ditambahkan ke keranjang. Klik Cart 🛒 untuk checkout.`);

            const originalText = this.innerText;
            this.innerText = 'Added ✓';
            this.disabled = true;

            setTimeout(() => {
                this.innerText = originalText;
                this.disabled = false;
            }, 1000);
        });
    });
}

/* ==========================
   TAMPILAN CART DI KERANJANG.HTML
========================== */
const cartItemsContainer = document.getElementById('cart-items-container');
const totalPriceElement = document.getElementById('total-price');

function displayCart() {
    if (!cartItemsContainer) return;

    cartItemsContainer.innerHTML = '';

    let total = 0;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <p style="text-align:center; font-size:18px; color:#888; padding: 20px;">
                Keranjang belanja kamu masih kosong. 🛒 <br>
                <a href="index.html#products-section" style="color:#ff4fa3; text-decoration:none; font-weight:bold;">
                    Yuk belanja dulu!
                </a>
            </p>
        `;

        if (totalPriceElement) {
            totalPriceElement.innerText = 'Rp0';
        }

        updateCartCount();
        return;
    }

    cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        const itemElement = document.createElement('div');
        itemElement.classList.add('cart-item');

        itemElement.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            
            <div class="item-detail">
                <h2>${item.name}</h2>
                <p>Official Lightstick</p>
                <span>Rp${item.price.toLocaleString('id-ID')}</span>
            </div>

            <div class="quantity">
                <button onclick="changeQuantity(${index}, -1)">-</button>
                <span>${item.quantity}</span>
                <button onclick="changeQuantity(${index}, 1)">+</button>
            </div>

            <h3>Rp${itemTotal.toLocaleString('id-ID')}</h3>
        `;

        cartItemsContainer.appendChild(itemElement);
    });

    if (totalPriceElement) {
        totalPriceElement.innerText = 'Rp' + total.toLocaleString('id-ID');
    }

    updateCartCount();
}

/* ==========================
   TOMBOL + DAN - DI CART
========================== */
window.changeQuantity = function (index, change) {
    cart[index].quantity += change;

    if (cart[index].quantity < 1) {
        cart.splice(index, 1);
    }

    localStorage.setItem('kpop_cart', JSON.stringify(cart));

    displayCart();
    updateCartCount();
};

/* ==========================
   CHECKOUT MODAL
========================== */
const btnCheckout = document.getElementById('btn-checkout');
const checkoutModal = document.getElementById('checkout-modal');
const btnCloseModal = document.getElementById('btn-close-modal');

if (btnCheckout && checkoutModal && btnCloseModal) {
    btnCheckout.addEventListener('click', function () {
        if (cart.length === 0) {
            alert('Keranjang kamu masih kosong!');
        } else {
            checkoutModal.classList.add('show');
        }
    });

    btnCloseModal.addEventListener('click', function () {
        checkoutModal.classList.remove('show');

        cart = [];
        localStorage.removeItem('kpop_cart');

        displayCart();
        updateCartCount();
    });
}

/* ==========================
   JALANKAN SAAT HALAMAN DIBUKA
========================== */
document.addEventListener('DOMContentLoaded', function () {
    updateCartCount();
    displayCart();
});