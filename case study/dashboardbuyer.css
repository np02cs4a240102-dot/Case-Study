// Buyer Dashboard JavaScript

// Inventory Data
const inventoryData = [
    {
        id: 1,
        material: 'Steel MS Plate',
        grade: 'IS 2062',
        supplier: 'Shree Hari Metals',
        stock: 32,
        maxStock: 50,
        price: 78450,
        brokerPrice: 96000,
        distance: 2.4,
        type: 'steel',
        verified: true
    },
    {
        id: 2,
        material: 'HDPE Granules',
        grade: 'Injection Grade',
        supplier: 'Eastern Polymer',
        stock: 18,
        maxStock: 40,
        price: 112300,
        brokerPrice: 135000,
        distance: 5.1,
        type: 'polymer',
        verified: true
    },
    {
        id: 3,
        material: 'Copper Wire Rod',
        grade: '8mm',
        supplier: 'Birat Copper Industries',
        stock: 45,
        maxStock: 60,
        price: 895200,
        brokerPrice: 1020000,
        distance: 3.8,
        type: 'copper',
        verified: true
    },
    {
        id: 4,
        material: 'Industrial Solvent',
        grade: 'Methylene Chloride',
        supplier: 'Koshi Chemicals',
        stock: 12,
        maxStock: 25,
        price: 94300,
        brokerPrice: 112000,
        distance: 7.2,
        type: 'chemical',
        verified: true
    },
    {
        id: 5,
        material: 'Steel Coil',
        grade: 'HR Coil',
        supplier: 'Eastern Steel Traders',
        stock: 28,
        maxStock: 45,
        price: 82300,
        brokerPrice: 99000,
        distance: 4.2,
        type: 'steel',
        verified: true
    }
];

// Suppliers Data
const suppliersData = [
    {
        name: 'Shree Hari Metals',
        location: 'Biratnagar-4',
        materials: ['Steel', 'Copper'],
        distance: '2.4 km',
        verified: ['PAN', 'VAT', 'Company Reg'],
        trustScore: 92
    },
    {
        name: 'Eastern Polymer',
        location: 'Ithari-8',
        materials: ['Polymers', 'PVC'],
        distance: '5.1 km',
        verified: ['PAN', 'VAT', 'Trade License'],
        trustScore: 88
    },
    {
        name: 'Birat Copper Industries',
        location: 'Biratnagar-12',
        materials: ['Copper', 'Brass'],
        distance: '3.8 km',
        verified: ['PAN', 'VAT', 'Company Reg'],
        trustScore: 95
    }
];

// Map Initialization
let inventoryMap;
function initInventoryMap() {
    const mapElement = document.getElementById('inventoryMap');
    if (!mapElement) return;
    
    inventoryMap = L.map('inventoryMap').setView([26.4583, 87.2833], 13);
    
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; OpenStreetMap contributors'
    }).addTo(inventoryMap);
    
    // Add 10km radius circle
    L.circle([26.4583, 87.2833], {
        radius: 10000,
        color: '#1a7f64',
        weight: 1,
        fillOpacity: 0.05
    }).addTo(inventoryMap);
    
    // Add markers for inventory
    inventoryData.forEach(item => {
        const offset = (item.id * 0.005);
        const marker = L.circleMarker([26.4583 + offset, 87.2833 + offset], {
            radius: 10,
            fillColor: getMarkerColor(item.type),
            color: '#fff',
            weight: 2,
            opacity: 1,
            fillOpacity: 0.8
        }).addTo(inventoryMap);
        
        marker.bindPopup(`
            <strong>${item.supplier}</strong><br>
            ${item.material}: ${item.stock}t available<br>
            Price: ₹${item.price.toLocaleString()}/ton<br>
            Distance: ${item.distance}km
        `);
    });
}

function getMarkerColor(type) {
    const colors = {
        steel: '#6b8c9e',
        polymer: '#7a9e6b',
        copper: '#c9874a',
        chemical: '#9e6b8c'
    };
    return colors[type] || '#1a7f64';
}

// Render Inventory Table
function renderInventoryTable() {
    const tbody = document.getElementById('inventoryTableBody');
    if (!tbody) return;
    
    tbody.innerHTML = inventoryData.map(item => {
        const savings = item.brokerPrice - item.price;
        const savingsPercent = ((savings / item.brokerPrice) * 100).toFixed(1);
        const stockPercent = (item.stock / item.maxStock) * 100;
        
        return `
            <tr>
                <td>
                    <div style="display:flex; align-items:center; gap:10px;">
                        <span class="legend-dot ${item.type}"></span>
                        <div>
                            <strong>${item.material}</strong>
                            <div style="font-size:0.75rem; color:#8b9aad;">${item.grade}</div>
                        </div>
                    </div>
                </td>
                <td>
                    ${item.supplier}
                    ${item.verified ? '<span style="margin-left:6px; color:#1a7f64;">✓</span>' : ''}
                </td>
                <td>
                    <div style="display:flex; align-items:center; gap:8px;">
                        <span>${item.stock}t</span>
                        <div class="progress-bar" style="width:60px;">
                            <div class="progress-fill" style="width:${stockPercent}%;"></div>
                        </div>
                    </div>
                </td>
                <td><strong>₹${item.price.toLocaleString()}</strong></td>
                <td style="color:#8b9aad;">₹${item.brokerPrice.toLocaleString()}</td>
                <td>
                    <span class="savings-badge">-${savingsPercent}%</span>
                    <span style="font-size:0.75rem; display:block; color:#6fcf97;">Save ₹${savings.toLocaleString()}</span>
                </td>
                <td>📍 ${item.distance} km</td>
                <td>
                    <button class="contact-btn" data-id="${item.id}">Contact</button>
                </td>
            </tr>
        `;
    }).join('');
    
    // Add contact button listeners
    document.querySelectorAll('.contact-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = e.target.dataset.id;
            const item = inventoryData.find(i => i.id == id);
            alert(`📞 Contacting ${item.supplier}\n\nMaterial: ${item.material}\nPrice: ₹${item.price}/ton\n\nA representative will connect you shortly.`);
        });
    });
}

// Render Suppliers Grid
function renderSuppliersGrid() {
    const grid = document.getElementById('suppliersGrid');
    if (!grid) return;
    
    grid.innerHTML = suppliersData.map(supplier => `
        <div class="supplier-card">
            <div class="supplier-header">
                <div class="supplier-avatar">${supplier.name.charAt(0)}</div>
                <div class="supplier-info">
                    <h4>${supplier.name}</h4>
                    <p>${supplier.location}</p>
                </div>
            </div>
            <div class="verification-badges-mini">
                ${supplier.verified.map(v => `<span class="badge-mini">✓ ${v}</span>`).join('')}
            </div>
            <div class="supplier-materials">
                ${supplier.materials.map(m => `<span class="material-tag">${m}</span>`).join('')}
            </div>
            <div class="supplier-distance">
                <span>📍 ${supplier.distance}</span>
                <span style="color:#1a7f64;">Trust Score: ${supplier.trustScore}</span>
            </div>
        </div>
    `).join('');
}

// Update Stats
function updateStats() {
    const totalStock = inventoryData.reduce((sum, item) => sum + item.stock, 0);
    const avgSaving = inventoryData.reduce((sum, item) => {
        return sum + ((item.brokerPrice - item.price) / item.brokerPrice * 100);
    }, 0) / inventoryData.length;
    
    document.getElementById('visibleInventory').textContent = totalStock + 't';
    document.getElementById('avgSavings').textContent = '-' + avgSaving.toFixed(1) + '%';
    document.getElementById('supplierCount').textContent = suppliersData.length;
}

// Load User Data
function loadUserData() {
    const userData = localStorage.getItem('stockstream_user');
    if (userData) {
        const user = JSON.parse(userData);
        document.getElementById('userName').textContent = user.name || 'Nitesh Shrestha';
        document.getElementById('userCompany').textContent = user.company || 'Shrestha Manufacturing';
        document.getElementById('headerName').textContent = user.name?.split(' ')[0] || 'Nitesh';
    }
}

// Search functionality
document.getElementById('searchInventory')?.addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase();
    const filteredData = inventoryData.filter(item => 
        item.material.toLowerCase().includes(searchTerm) ||
        item.supplier.toLowerCase().includes(searchTerm)
    );
    
    // Re-render with filtered data (simplified - would use state management in production)
    const tbody = document.getElementById('inventoryTableBody');
    if (!tbody) return;
    
    tbody.innerHTML = filteredData.map(item => {
        const savings = item.brokerPrice - item.price;
        const savingsPercent = ((savings / item.brokerPrice) * 100).toFixed(1);
        
        return `
            <tr>
                <td>
                    <div style="display:flex; align-items:center; gap:10px;">
                        <span class="legend-dot ${item.type}"></span>
                        <strong>${item.material}</strong>
                    </div>
                </td>
                <td>${item.supplier}</td>
                <td>${item.stock}t</td>
                <td>₹${item.price.toLocaleString()}</td>
                <td>₹${item.brokerPrice.toLocaleString()}</td>
                <td><span class="savings-badge">-${savingsPercent}%</span></td>
                <td>${item.distance} km</td>
                <td><button class="contact-btn" data-id="${item.id}">Contact</button></td>
            </tr>
        `;
    });
});

// Refresh Ledger
document.getElementById('refreshLedger')?.addEventListener('click', () => {
    const btn = document.getElementById('refreshLedger');
    btn.style.transform = 'rotate(180deg)';
    btn.style.transition = 'transform 0.4s';
    
    setTimeout(() => {
        btn.style.transform = 'rotate(360deg)';
        renderInventoryTable();
        updateStats();
        
        setTimeout(() => {
            btn.style.transform = 'rotate(0deg)';
        }, 200);
    }, 200);
    
    // Show notification
    showNotification('📊 Ledger updated · 847t visible inventory');
});

// Logout
document.getElementById('logoutBtn')?.addEventListener('click', () => {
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
document.addEventListener('DOMContentLoaded', () => {
    loadUserData();
    initInventoryMap();
    renderInventoryTable();
    renderSuppliersGrid();
    updateStats();
    
    // Add animation style
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideUp {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }
    `;
    document.head.appendChild(style);
});