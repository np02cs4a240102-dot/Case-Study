// Seller Dashboard JavaScript

// Load Seller Data
function loadSellerData() {
    const userData = localStorage.getItem('stockstream_user');
    if (userData) {
        const user = JSON.parse(userData);
        document.getElementById('sellerName').textContent = user.company || 'Shree Hari Metals';
    }
    
    // Load registration data if available
    const regData = localStorage.getItem('stockstream_seller_registration');
    if (regData) {
        const data = JSON.parse(regData);
        document.getElementById('sellerLocation').textContent = data.municipality || 'Biratnagar-4';
    }
}

// Add Inventory Button
document.getElementById('addInventoryBtn')?.addEventListener('click', () => {
    const material = prompt('Enter material name:');
    if (!material) return;
    
    const quantity = prompt('Enter quantity (tons):');
    if (!quantity) return;
    
    const price = prompt('Enter price per ton (₹):');
    if (!price) return;
    
    // Add to table
    const tbody = document.getElementById('sellerInventoryBody');
    const newRow = document.createElement('tr');
    newRow.innerHTML = `
        <td>${material}</td>
        <td>Standard</td>
        <td>${quantity}t</td>
        <td>₹${parseInt(price).toLocaleString()}</td>
        <td>₹${(parseInt(price) * 1.2).toLocaleString()}</td>
        <td><span class="savings-badge">Active</span></td>
        <td><button class="contact-btn">Update</button></td>
    `;
    tbody.appendChild(newRow);
    
    showNotification(`✅ ${quantity}t of ${material} added to inventory`);
});

// Logout
document.getElementById('sellerLogout')?.addEventListener('click', () => {
    localStorage.removeItem('stockstream_user');
    window.location.href = 'index.html';
});

// Notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        bottom: 24px;
        right: 24px;
        background: #1a7f64;
        color: white;
        padding: 12px 20px;
        border-radius: 40px;
        z-index: 1000;
        animation: slideUp 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transition = 'opacity 0.3s';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Initialize
document.addEventListener('DOMContentLoaded', loadSellerData);

// Add inquiry response handlers
document.querySelectorAll('.inquiry-item .contact-btn')?.forEach(btn => {
    btn.addEventListener('click', () => {
        alert('📞 Opening communication channel with buyer...\n\nYou can now negotiate directly.');
    });
});