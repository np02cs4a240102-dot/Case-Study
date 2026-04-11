// Buyer Dashboard JavaScript

// Toast Notification
function showNotification(message, type) {
    type = type || 'success';
    var existing = document.getElementById('ss-dash-toast');
    if (existing) existing.remove();
    var toast = document.createElement('div');
    toast.id = 'ss-dash-toast';
    var bg = type === 'error' ? '#c0392b' : '#1a7f64';
    toast.style.cssText = 'position:fixed;bottom:24px;right:24px;background:' + bg + ';color:#fff;' +
        'padding:12px 20px;border-radius:40px;z-index:1000;font-weight:500;font-size:0.9rem;' +
        'box-shadow:0 6px 20px rgba(0,0,0,0.3);animation:slideUp .3s ease;';
    toast.textContent = message;
    if (!document.getElementById('ss-anim')) {
        var s = document.createElement('style');
        s.id = 'ss-anim';
        s.textContent = '@keyframes slideUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}';
        document.head.appendChild(s);
    }
    document.body.appendChild(toast);
    setTimeout(function() {
        toast.style.opacity = '0'; toast.style.transition = 'opacity .3s';
        setTimeout(function() { toast.remove(); }, 300);
    }, 3500);
}

// Contact Modal
function showContactModal(supplierName, material, price) {
    var overlay = document.createElement('div');
    overlay.style.cssText = 'position:fixed;inset:0;background:rgba(10,14,20,.95);backdrop-filter:blur(8px);' +
        'display:flex;align-items:center;justify-content:center;z-index:2000;padding:20px;';
    overlay.innerHTML =
        '<div style="background:#131e28;border:1px solid #1e2e3c;border-radius:24px;padding:36px;max-width:480px;width:100%;position:relative;">' +
        '<button id="closeContact" style="position:absolute;top:16px;right:16px;background:#1e2e3c;border:none;color:#8b9aad;width:36px;height:36px;border-radius:50%;font-size:22px;cursor:pointer;line-height:1;display:flex;align-items:center;justify-content:center;">×</button>' +
        '<div style="display:flex;align-items:center;gap:16px;margin-bottom:24px;">' +
        '<div style="width:56px;height:56px;background:rgba(26,127,100,.15);border-radius:14px;display:flex;align-items:center;justify-content:center;font-size:1.5rem;">📞</div>' +
        '<div><h3 style="font-size:1.2rem;font-weight:700;margin-bottom:4px;">' + supplierName + '</h3>' +
        '<p style="color:#8b9aad;font-size:0.85rem;">' + material + ' · ' + price + '</p></div></div>' +
        '<div style="background:#0a0e14;border-radius:14px;padding:20px;margin-bottom:20px;">' +
        '<div style="display:flex;flex-direction:column;gap:12px;">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;"><span style="color:#8b9aad;font-size:0.9rem;">Phone</span><span style="color:#1a7f64;font-weight:600;">+977-021-XXXXXX</span></div>' +
        '<div style="display:flex;justify-content:space-between;align-items:center;"><span style="color:#8b9aad;font-size:0.9rem;">Email</span><span style="color:#1a7f64;font-weight:600;">info@supplier.np</span></div>' +
        '<div style="display:flex;justify-content:space-between;align-items:center;"><span style="color:#8b9aad;font-size:0.9rem;">Response Time</span><span>Within 2 hours</span></div>' +
        '<div style="display:flex;justify-content:space-between;align-items:center;"><span style="color:#8b9aad;font-size:0.9rem;">Verification</span><span style="color:#6fcf97;">✓ PAN/VAT Verified</span></div>' +
        '</div></div>' +
        '<textarea id="contactMsg" placeholder="Optional message to supplier (quantity needed, delivery terms, etc.)…" style="width:100%;background:#0a0e14;border:1px solid #1e2e3c;border-radius:12px;padding:12px 16px;color:#e6edf3;font-size:0.9rem;font-family:inherit;resize:vertical;min-height:80px;margin-bottom:16px;box-sizing:border-box;outline:none;"></textarea>' +
        '<button id="sendInquiryBtn" style="background:#1a7f64;color:#fff;border:none;padding:14px;border-radius:40px;font-weight:600;font-size:1rem;cursor:pointer;width:100%;transition:all .2s;">Send Inquiry →</button>' +
        '</div>';
    document.body.appendChild(overlay);
    overlay.querySelector('#closeContact').addEventListener('click', function() { overlay.remove(); });
    overlay.addEventListener('click', function(e) { if (e.target === overlay) overlay.remove(); });
    overlay.querySelector('#sendInquiryBtn').addEventListener('click', function() {
        overlay.remove();
        showNotification('✅ Inquiry sent to ' + supplierName + '! They will respond within 2 hours.');
    });
}

// Inventory Data
var inventoryData = [
    { id: 1, material: 'Steel MS Plate', grade: 'IS 2062', supplier: 'Shree Hari Metals', stock: 32, maxStock: 50, price: 78450, brokerPrice: 96000, distance: 2.4, type: 'steel', verified: true },
    { id: 2, material: 'HDPE Granules', grade: 'Injection Grade', supplier: 'Eastern Polymer', stock: 18, maxStock: 40, price: 112300, brokerPrice: 135000, distance: 5.1, type: 'polymer', verified: true },
    { id: 3, material: 'Copper Wire Rod', grade: '8mm', supplier: 'Birat Copper Industries', stock: 45, maxStock: 60, price: 895200, brokerPrice: 1020000, distance: 3.8, type: 'copper', verified: true },
    { id: 4, material: 'Industrial Solvent', grade: 'Methylene Chloride', supplier: 'Koshi Chemicals', stock: 12, maxStock: 25, price: 94300, brokerPrice: 112000, distance: 7.2, type: 'chemical', verified: true },
    { id: 5, material: 'Steel Coil', grade: 'HR Coil', supplier: 'Eastern Steel Traders', stock: 28, maxStock: 45, price: 82300, brokerPrice: 99000, distance: 4.2, type: 'steel', verified: true }
];

// Suppliers Data
var suppliersData = [
    { name: 'Shree Hari Metals', location: 'Biratnagar-4', materials: ['Steel', 'Copper'], distance: '2.4 km', verified: ['PAN', 'VAT', 'Company Reg'], trustScore: 92 },
    { name: 'Eastern Polymer', location: 'Ithari-8', materials: ['Polymers', 'PVC'], distance: '5.1 km', verified: ['PAN', 'VAT', 'Trade License'], trustScore: 88 },
    { name: 'Birat Copper Industries', location: 'Biratnagar-12', materials: ['Copper', 'Brass'], distance: '3.8 km', verified: ['PAN', 'VAT', 'Company Reg'], trustScore: 95 }
];

// Map Initialization
var inventoryMap;
function initInventoryMap() {
    var mapElement = document.getElementById('inventoryMap');
    if (!mapElement) return;

    inventoryMap = L.map('inventoryMap').setView([26.4583, 87.2833], 13);
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; OpenStreetMap contributors'
    }).addTo(inventoryMap);

    L.circle([26.4583, 87.2833], { radius: 10000, color: '#1a7f64', weight: 1, fillOpacity: 0.05 }).addTo(inventoryMap);

    inventoryData.forEach(function(item) {
        var offset = item.id * 0.005;
        var marker = L.circleMarker([26.4583 + offset, 87.2833 + offset], {
            radius: 10, fillColor: getMarkerColor(item.type), color: '#fff', weight: 2, opacity: 1, fillOpacity: 0.8
        }).addTo(inventoryMap);
        marker.bindPopup('<strong>' + item.supplier + '</strong><br>' + item.material + ': ' + item.stock + 't available<br>Price: ₹' + item.price.toLocaleString() + '/ton<br>Distance: ' + item.distance + 'km');
    });
}

function getMarkerColor(type) {
    var colors = { steel: '#6b8c9e', polymer: '#7a9e6b', copper: '#c9874a', chemical: '#9e6b8c' };
    return colors[type] || '#1a7f64';
}

// Render Inventory Table
function renderInventoryTable(data) {
    data = data || inventoryData;
    var tbody = document.getElementById('inventoryTableBody');
    if (!tbody) return;

    tbody.innerHTML = data.map(function(item) {
        var savings = item.brokerPrice - item.price;
        var savingsPercent = ((savings / item.brokerPrice) * 100).toFixed(1);
        var stockPercent = (item.stock / item.maxStock) * 100;
        return '<tr>' +
            '<td><div style="display:flex;align-items:center;gap:10px;">' +
            '<span class="legend-dot ' + item.type + '"></span>' +
            '<div><strong>' + item.material + '</strong><div style="font-size:.75rem;color:#8b9aad;">' + item.grade + '</div></div></div></td>' +
            '<td>' + item.supplier + (item.verified ? '<span style="margin-left:6px;color:#1a7f64;">✓</span>' : '') + '</td>' +
            '<td><div style="display:flex;align-items:center;gap:8px;"><span>' + item.stock + 't</span>' +
            '<div class="progress-bar" style="width:60px;"><div class="progress-fill" style="width:' + stockPercent + '%;"></div></div></div></td>' +
            '<td><strong>₹' + item.price.toLocaleString() + '</strong></td>' +
            '<td style="color:#8b9aad;">₹' + item.brokerPrice.toLocaleString() + '</td>' +
            '<td><span class="savings-badge">-' + savingsPercent + '%</span><span style="font-size:.75rem;display:block;color:#6fcf97;">Save ₹' + savings.toLocaleString() + '</span></td>' +
            '<td>📍 ' + item.distance + ' km</td>' +
            '<td><button class="contact-btn" data-id="' + item.id + '">Contact</button></td>' +
            '</tr>';
    }).join('');

    tbody.querySelectorAll('.contact-btn').forEach(function(btn) {
        btn.addEventListener('click', function() {
            var id = btn.getAttribute('data-id');
            var item = inventoryData.find(function(i) { return i.id == id; });
            if (item) showContactModal(item.supplier, item.material, '₹' + item.price.toLocaleString() + '/ton');
        });
    });
}

// Render Suppliers Grid
function renderSuppliersGrid() {
    var grid = document.getElementById('suppliersGrid');
    if (!grid) return;
    grid.innerHTML = suppliersData.map(function(s) {
        return '<div class="supplier-card">' +
            '<div class="supplier-header">' +
            '<div class="supplier-avatar">' + s.name.charAt(0) + '</div>' +
            '<div class="supplier-info"><h4>' + s.name + '</h4><p>' + s.location + '</p></div></div>' +
            '<div class="verification-badges-mini">' + s.verified.map(function(v) { return '<span class="badge-mini">✓ ' + v + '</span>'; }).join('') + '</div>' +
            '<div class="supplier-materials">' + s.materials.map(function(m) { return '<span class="material-tag">' + m + '</span>'; }).join('') + '</div>' +
            '<div class="supplier-distance">' +
            '<span>📍 ' + s.distance + '</span>' +
            '<span style="color:#1a7f64;">Trust Score: ' + s.trustScore + '</span></div>' +
            '<button class="contact-btn" style="width:100%;margin-top:14px;" data-name="' + s.name + '">Contact Supplier</button>' +
            '</div>';
    }).join('');

    grid.querySelectorAll('.contact-btn').forEach(function(btn) {
        btn.addEventListener('click', function() {
            var name = btn.getAttribute('data-name');
            var supplier = suppliersData.find(function(s) { return s.name === name; });
            if (supplier) showContactModal(supplier.name, supplier.materials.join(', '), 'Multiple materials');
        });
    });
}

// Update Stats
function updateStats() {
    var totalStock = inventoryData.reduce(function(sum, i) { return sum + i.stock; }, 0);
    var avgSaving = inventoryData.reduce(function(sum, i) {
        return sum + ((i.brokerPrice - i.price) / i.brokerPrice * 100);
    }, 0) / inventoryData.length;

    var el1 = document.getElementById('visibleInventory');
    var el2 = document.getElementById('avgSavings');
    var el3 = document.getElementById('supplierCount');
    if (el1) el1.textContent = totalStock + 't';
    if (el2) el2.textContent = '-' + avgSaving.toFixed(1) + '%';
    if (el3) el3.textContent = suppliersData.length;
}

// Load User Data
function loadUserData() {
    var userData = localStorage.getItem('stockstream_user');
    if (userData) {
        var user = JSON.parse(userData);
        var el1 = document.getElementById('userName');
        var el2 = document.getElementById('userCompany');
        var el3 = document.getElementById('headerName');
        var el4 = document.getElementById('trustScore');
        var el5 = document.getElementById('userInitials');
        if (el1) el1.textContent = user.name || 'Nitesh Shrestha';
        if (el2) el2.textContent = user.company || 'Shrestha Manufacturing';
        if (el3) el3.textContent = (user.name || 'Nitesh').split(' ')[0];
        if (el4) el4.textContent = user.verified ? '92' : '76';
        if (el5) el5.textContent = (user.name || 'NS').split(' ').map(function(n) { return n[0]; }).join('').toUpperCase().slice(0, 2);
    }
}

// Search
var searchInput = document.getElementById('searchInventory');
if (searchInput) {
    searchInput.addEventListener('input', function(e) {
        var term = e.target.value.toLowerCase();
        var filtered = inventoryData.filter(function(item) {
            return item.material.toLowerCase().includes(term) || item.supplier.toLowerCase().includes(term);
        });
        renderInventoryTable(filtered);
    });
}

// Refresh
var refreshBtn = document.getElementById('refreshLedger');
if (refreshBtn) {
    refreshBtn.addEventListener('click', function() {
        refreshBtn.style.transform = 'rotate(180deg)';
        refreshBtn.style.transition = 'transform 0.4s';
        setTimeout(function() {
            refreshBtn.style.transform = 'rotate(360deg)';
            renderInventoryTable();
            updateStats();
            setTimeout(function() { refreshBtn.style.transform = 'rotate(0deg)'; }, 200);
        }, 300);
        showNotification('📊 Ledger updated · ' + inventoryData.reduce(function(s,i){return s+i.stock;},0) + 't visible inventory');
    });
}

// Notification Bell
var notifBtn = document.querySelector('.notification-btn');
if (notifBtn) {
    notifBtn.addEventListener('click', function() {
        var overlay = document.createElement('div');
        overlay.style.cssText = 'position:fixed;inset:0;background:rgba(10,14,20,.7);z-index:1500;';
        var panel = document.createElement('div');
        panel.style.cssText = 'position:fixed;top:70px;right:20px;background:#131e28;border:1px solid #1e2e3c;border-radius:20px;width:320px;padding:20px;z-index:1501;box-shadow:0 16px 40px rgba(0,0,0,.4);';
        panel.innerHTML = '<h4 style="font-weight:600;margin-bottom:16px;">Notifications <span style="background:#e85c5c;color:#fff;padding:2px 8px;border-radius:20px;font-size:.75rem;margin-left:6px;">3</span></h4>' +
            '<div style="display:flex;flex-direction:column;gap:12px;">' +
            '<div style="background:#0a0e14;border-radius:12px;padding:14px;border-left:3px solid #1a7f64;"><strong style="font-size:.9rem;">Price Drop Alert</strong><p style="color:#8b9aad;font-size:.8rem;margin-top:4px;">Steel MS Plate dropped to ₹78,450/ton · 22% below broker quote</p></div>' +
            '<div style="background:#0a0e14;border-radius:12px;padding:14px;border-left:3px solid #e6b85c;"><strong style="font-size:.9rem;">New Supplier Verified</strong><p style="color:#8b9aad;font-size:.8rem;margin-top:4px;">Eastern Steel Traders has been verified and added to your network</p></div>' +
            '<div style="background:#0a0e14;border-radius:12px;padding:14px;border-left:3px solid #6b8c9e;"><strong style="font-size:.9rem;">Inventory Update</strong><p style="color:#8b9aad;font-size:.8rem;margin-top:4px;">Birat Copper Industries restocked 45t of Copper Wire Rod</p></div>' +
            '</div>';
        document.body.appendChild(overlay);
        document.body.appendChild(panel);
        overlay.addEventListener('click', function() { overlay.remove(); panel.remove(); });
    });
}

// Nav items
document.querySelectorAll('.sidebar-nav .nav-item').forEach(function(item) {
    item.addEventListener('click', function(e) {
        e.preventDefault();
        document.querySelectorAll('.sidebar-nav .nav-item').forEach(function(n) { n.classList.remove('active'); });
        item.classList.add('active');
        var text = item.textContent.trim();
        if (text !== 'Dashboard') showNotification('📂 ' + text + ' view · Coming soon');
    });
});

// Logout
var logoutBtn = document.getElementById('logoutBtn');
if (logoutBtn) {
    logoutBtn.addEventListener('click', function() {
        localStorage.removeItem('stockstream_user');
        window.location.href = 'index.html';
    });
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    loadUserData();
    initInventoryMap();
    renderInventoryTable();
    renderSuppliersGrid();
    updateStats();

    setTimeout(function() {
        showNotification('🏭 Welcome back! 24 suppliers active, 847t inventory visible.');
    }, 600);
});