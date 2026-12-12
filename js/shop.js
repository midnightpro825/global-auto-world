// ===== Spare Parts Catalog (edit these to match your stock) =====
const products = [
    { id: 1, name: 'Front Brake Pads (Toyota)', price: 450,  img: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=400' },
    { id: 2, name: 'Oil Filter (Universal)',    price: 120,  img: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=400' },
    { id: 3, name: 'Car Battery 12V',           price: 1200, img: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=400' },
    { id: 4, name: 'Spark Plugs (Set of 4)',    price: 280,  img: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=400' },
    { id: 5, name: 'Air Filter',                price: 180,  img: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=400' },
    { id: 6, name: 'Headlight Bulb (Pair)',     price: 220,  img: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=400' }
];

// Render products
function renderProducts() {
    const grid = document.getElementById('productGrid');
    if (!grid) return;

    products.forEach(p => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <img src="${p.img}" alt="${p.name}">
            <h3>${p.name}</h3>
            <p class="price">K ${p.price}</p>
            <button class="btn" onclick="orderPart('${p.name}', ${p.price})">Order for Delivery</button>
        `;
        grid.appendChild(card);
    });
}

// Order handling
function orderPart(name, price) {
    const userRaw = localStorage.getItem('loggedInUser');
    if (!userRaw) {
        alert('Please login first to place an order.');
        window.location.href = 'login.html';
        return;
    }

    const user = JSON.parse(userRaw);
    const orders = JSON.parse(localStorage.getItem('orders') || '[]');
    orders.push({
        part: name,
        price: price,
        customer: user.email,
        date: new Date().toLocaleString()
    });
    localStorage.setItem('orders', JSON.stringify(orders));

    const msg = `Order placed for ${name} (K${price}). We will contact you for delivery details.`;
    alert(msg);

    // Optional: offer to send order via WhatsApp
    const waMsg = encodeURIComponent(`Hello, I (${user.name}) would like to order: ${name} - K${price}. Please confirm delivery.`);
    if (confirm('Would you like to send this order to us on WhatsApp?')) {
        window.open(`https://wa.me/260979466320?text=${waMsg}`, '_blank');
    }
}

document.addEventListener('DOMContentLoaded', renderProducts);
