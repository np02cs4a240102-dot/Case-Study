// Seller Dashboard JavaScript

// Toast Notification
function showNotification(message, type) {
    type = type || 'success';
    var existing = document.getElementById('ss-seller-toast');
    if (existing) existing.remove();
    var toast = document.createElement('div');
    toast.id = 'ss-seller-toast';
    var bg = type === 'error' ? '#c0392b' : '#1a7f64';
    toast.style.cssText = 'position:fixed;bottom:24px;right:24px;background:' + bg + ';color:#fff;' +
        'padding:12px 20px;border-radius:40px;z-index:1000;font-weight:500;font-size:0.9rem;' +
        'box-shadow:0 6px 20px rgba(0,0,0,.3);animation:slideUp .3s ease;';
    toast.textContent = message;
    if (!document.getElementById('ss-anim-s')) {
        var s = document.createElement('style');
        s.id = 'ss-anim-s';
        s.textContent = '@keyframes slideUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}';
        document.head.appendChild(s);
    }
    document.body.appendChild(toast);
    setTimeout(function() {
        toast.style.opacity = '0'; toast.style.transition = 'opacity .3s';
        setTimeout(function() { toast.remove(); }, 300);
    }, 3500);
}

// Add Inventory Modal
function showAddInventoryModal() {
    var overlay = document.createElement('div');
    overlay.style.cssText = 'position:fixed;inset:0;background:rgba(10,14,20,.95);backdrop-filter:blur(8px);' +
        'display:flex;align-items:center;justify-content:center;z-index:2000;padding:20px;';
    overlay.innerHTML =
        '<div style="background:#131e28;border:1px solid #1e2e3c;border-radius:24px;padding:36px;max-width:480px;width:100%;position:relative;">' +
        '<button id="closeAddInv" style="position:absolute;top:16px;right:16px;background:#1e2e3c;border:none;color:#8b9aad;width:36px;height:36px;border-radius:50%;font-size:22px;cursor:pointer;line-height:1;display:flex;align-items:center;justify-content:center;">×</button>' +
        '<h3 style="font-size:1.3rem;font-weight:700;margin-bottom:24px;">Add Stock</h3>' +
        '<div style="display:flex;flex-direction:column;gap:16px;">' +
        '<div style="display:flex;flex-direction:column;gap:6px;">' +
        '<label style="font-size:.85rem;font-weight:500;color:#8b9aad;">Material Name *</label>' +
        '<input id="inv-material" placeholder="e.g. Steel MS Plate" style="background:#0a0e14;border:1px solid #1e2e3c;border-radius:10px;padding:11px 14px;color:#e6edf3;font-size:.95rem;font-family:inherit;outline:none;"></div>' +
        '<div style="display:flex;flex-direction:column;gap:6px;">' +
        '<label style="font-size:.85rem;font-weight:500;color:#8b9aad;">Grade / Type</label>' +
        '<input id="inv-grade" placeholder="e.g. IS 2062" style="background:#0a0e14;border:1px solid #1e2e3c;border-radius:10px;padding:11px 14px;color:#e6edf3;font-size:.95rem;font-family:inherit;outline:none;"></div>' +
        '<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">' +
        '<div style="display:flex;flex-direction:column;gap:6px;"><label style="font-size:.85rem;font-weight:500;color:#8b9aad;">Quantity (tons) *</label>' +
        '<input id="inv-qty" type="number" min="1" placeholder="e.g. 20" style="background:#0a0e14;border:1px solid #1e2e3c;border-radius:10px;padding:11px 14px;color:#e6edf3;font-size:.95rem;font-family:inherit;outline:none;"></div>' +
        '<div style="display:flex;flex-direction:column;gap:6px;"><label style="font-size:.85rem;font-weight:500;color:#8b9aad;">Price per Ton (₹) *</label>' +
        '<input id="inv-price" type="number" min="1" placeholder="e.g. 78000" style="background:#0a0e14;border:1px solid #1e2e3c;border-radius:10px;padding:11px 14px;color:#e6edf3;font-size:.95rem;font-family:inherit;outline:none;"></div></div>' +
        '</div>' +
        '<button id="submitAddInv" style="background:#1a7f64;color:#fff;border:none;padding:14px;border-radius:40px;font-weight:600;font-size:1rem;cursor:pointer;width:100%;margin-top:20px;">Add to Inventory →</button>' +
        '</div>';
    document.body.appendChild(overlay);
    overlay.querySelector('#closeAddInv').addEventListener('click', function() { overlay.remove(); });
    overlay.addEventListener('click', function(e) { if (e.target === overlay) overlay.remove(); });
    overlay.querySelector('#submitAddInv').addEventListener('click', function() {
        var material = overlay.querySelector('#inv-material').value.trim();
        var grade = overlay.querySelector('#inv-grade').value.trim() || 'Standard';
        var qty = overlay.querySelector('#inv-qty').value.trim();
        var price = overlay.querySelector('#inv-price').value.trim();
        if (!material || !qty || !price) { showNotification('Please fill in all required fields.', 'error'); return; }
        var brokerPrice = Math.round(parseInt(price) * 1.2);
        var tbody = document.getElementById('sellerInventoryBody');
        if (tbody) {
            var row = document.createElement('tr');
            row.innerHTML = '<td>' + material + '</td><td>' + grade + '</td><td>' + qty + 't</td>' +
                '<td>₹' + parseInt(price).toLocaleString() + '</td><td>₹' + brokerPrice.toLocaleString() + '</td>' +
                '<td><span class="savings-badge">Active</span></td><td><button class="contact-btn update-btn">Update</button></td>';
            tbody.appendChild(row);
            row.querySelector('.update-btn').addEventListener('click', function() { showUpdateModal(row, material); });
            updateTotalInventory();
        }
        overlay.remove();
        showNotification('✅ ' + qty + 't of ' + material + ' added to inventory');
    });
}

// Update Stock Modal
function showUpdateModal(row, materialName) {
    var overlay = document.createElement('div');
    overlay.style.cssText = 'position:fixed;inset:0;background:rgba(10,14,20,.95);backdrop-filter:blur(8px);' +
        'display:flex;align-items:center;justify-content:center;z-index:2000;padding:20px;';
    overlay.innerHTML =
        '<div style="background:#131e28;border:1px solid #1e2e3c;border-radius:24px;padding:36px;max-width:420px;width:100%;position:relative;">' +
        '<button id="closeUpdate" style="position:absolute;top:16px;right:16px;background:#1e2e3c;border:none;color:#8b9aad;width:36px;height:36px;border-radius:50%;font-size:22px;cursor:pointer;line-height:1;display:flex;align-items:center;justify-content:center;">×</button>' +
        '<h3 style="font-size:1.2rem;font-weight:700;margin-bottom:8px;">Update Stock</h3>' +
        '<p style="color:#8b9aad;font-size:.9rem;margin-bottom:24px;">' + materialName + '</p>' +
        '<div style="display:flex;flex-direction:column;gap:14px;">' +
        '<div style="display:flex;flex-direction:column;gap:6px;"><label style="font-size:.85rem;font-weight:500;color:#8b9aad;">New Quantity (tons)</label>' +
        '<input id="upd-qty" type="number" min="0" placeholder="Enter current stock" style="background:#0a0e14;border:1px solid #1e2e3c;border-radius:10px;padding:11px 14px;color:#e6edf3;font-size:.95rem;font-family:inherit;outline:none;"></div>' +
        '<div style="display:flex;flex-direction:column;gap:6px;"><label style="font-size:.85rem;font-weight:500;color:#8b9aad;">New Price per Ton (₹)</label>' +
        '<input id="upd-price" type="number" min="0" placeholder="Enter new price" style="background:#0a0e14;border:1px solid #1e2e3c;border-radius:10px;padding:11px 14px;color:#e6edf3;font-size:.95rem;font-family:inherit;outline:none;"></div>' +
        '</div>' +
        '<div style="display:flex;gap:12px;margin-top:20px;">' +
        '<button id="deleteStockBtn" style="background:transparent;color:#e85c5c;border:1px solid #e85c5c;padding:12px;border-radius:40px;font-weight:600;font-size:.9rem;cursor:pointer;flex:1;">Remove Stock</button>' +
        '<button id="saveUpdateBtn" style="background:#1a7f64;color:#fff;border:none;padding:12px;border-radius:40px;font-weight:600;font-size:.9rem;cursor:pointer;flex:2;">Save Changes →</button>' +
        '</div></div>';
    document.body.appendChild(overlay);
    overlay.querySelector('#closeUpdate').addEventListener('click', function() { overlay.remove(); });
    overlay.addEventListener('click', function(e) { if (e.target === overlay) overlay.remove(); });
    overlay.querySelector('#saveUpdateBtn').addEventListener('click', function() {
        var qty = overlay.querySelector('#upd-qty').value.trim();
        var price = overlay.querySelector('#upd-price').value.trim();
        if (qty && row) { row.cells[2].textContent = qty + 't'; }
        if (price && row) {
            row.cells[3].innerHTML = '₹' + parseInt(price).toLocaleString();
            row.cells[4].innerHTML = '₹' + Math.round(parseInt(price)*1.2).toLocaleString();
        }
        updateTotalInventory();
        overlay.remove();
        showNotification('✅ ' + materialName + ' updated successfully.');
    });
    overlay.querySelector('#deleteStockBtn').addEventListener('click', function() {
        if (row && row.parentNode) row.parentNode.removeChild(row);
        updateTotalInventory();
        overlay.remove();
        showNotification(materialName + ' removed from inventory.');
    });
}

// Update Total Inventory Stats
function updateTotalInventory() {
    var tbody = document.getElementById('sellerInventoryBody');
    if (!tbody) return;
    var total = 0;
    tbody.querySelectorAll('tr').forEach(function(row) {
        var qtyText = row.cells[2].textContent.replace('t', '').trim();
        total += parseInt(qtyText) || 0;
    });
    var el = document.getElementById('totalInventory');
    if (el) el.textContent = total + 't';
}

// Respond to Inquiry Modal
function showRespondModal(buyerName, details) {
    var overlay = document.createElement('div');
    overlay.style.cssText = 'position:fixed;inset:0;background:rgba(10,14,20,.95);backdrop-filter:blur(8px);' +
        'display:flex;align-items:center;justify-content:center;z-index:2000;padding:20px;';
    overlay.innerHTML =
        '<div style="background:#131e28;border:1px solid #1e2e3c;border-radius:24px;padding:36px;max-width:480px;width:100%;position:relative;">' +
        '<button id="closeRespond" style="position:absolute;top:16px;right:16px;background:#1e2e3c;border:none;color:#8b9aad;width:36px;height:36px;border-radius:50%;font-size:22px;cursor:pointer;line-height:1;display:flex;align-items:center;justify-content:center;">×</button>' +
        '<div style="display:flex;align-items:center;gap:14px;margin-bottom:24px;">' +
        '<div style="width:52px;height:52px;background:rgba(26,127,100,.15);border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:1.4rem;">💬</div>' +
        '<div><h3 style="font-size:1.15rem;font-weight:700;margin-bottom:2px;">Respond to Inquiry</h3>' +
        '<p style="color:#8b9aad;font-size:.85rem;">' + buyerName + ' · ' + details + '</p></div></div>' +
        '<div style="background:#0a0e14;border-radius:12px;padding:16px;margin-bottom:18px;">' +
        '<div style="display:flex;flex-direction:column;gap:10px;">' +
        '<div style="display:flex;justify-content:space-between;"><span style="color:#8b9aad;font-size:.85rem;">Buyer</span><span style="font-weight:600;">' + buyerName + '</span></div>' +
        '<div style="display:flex;justify-content:space-between;"><span style="color:#8b9aad;font-size:.85rem;">Request</span><span>' + details + '</span></div>' +
        '<div style="display:flex;justify-content:space-between;"><span style="color:#8b9aad;font-size:.85rem;">Status</span><span style="color:#e6b85c;">Awaiting Response</span></div>' +
        '</div></div>' +
        '<textarea id="respondMsg" placeholder="Your response to the buyer…" style="width:100%;background:#0a0e14;border:1px solid #1e2e3c;border-radius:12px;padding:12px 16px;color:#e6edf3;font-size:.9rem;font-family:inherit;resize:vertical;min-height:90px;margin-bottom:16px;box-sizing:border-box;outline:none;"></textarea>' +
        '<div style="display:flex;gap:12px;">' +
        '<button id="declineInquiry" style="background:transparent;color:#e85c5c;border:1px solid #e85c5c;padding:12px;border-radius:40px;font-weight:600;font-size:.9rem;cursor:pointer;flex:1;">Decline</button>' +
        '<button id="sendResponse" style="background:#1a7f64;color:#fff;border:none;padding:12px;border-radius:40px;font-weight:600;font-size:.9rem;cursor:pointer;flex:2;">Send Response →</button>' +
        '</div></div>';
    document.body.appendChild(overlay);
    overlay.querySelector('#closeRespond').addEventListener('click', function() { overlay.remove(); });
    overlay.addEventListener('click', function(e) { if (e.target === overlay) overlay.remove(); });
    overlay.querySelector('#sendResponse').addEventListener('click', function() {
        overlay.remove();
        showNotification('✅ Response sent to ' + buyerName + '! Direct communication channel opened.');
    });
    overlay.querySelector('#declineInquiry').addEventListener('click', function() {
        overlay.remove();
        showNotification('Inquiry from ' + buyerName + ' declined.');
    });
}

// Load Seller Data
function loadSellerData() {
    var userData = localStorage.getItem('stockstream_user');
    if (userData) {
        var user = JSON.parse(userData);
        var el = document.getElementById('sellerName');
        var el2 = document.getElementById('sellerInitials');
        if (el) el.textContent = user.company || 'Shree Hari Metals';
        if (el2) el2.textContent = (user.company || 'SH').split(' ').map(function(n) { return n[0]; }).join('').toUpperCase().slice(0, 2);
    }
    var regData = localStorage.getItem('stockstream_seller_registration');
    if (regData) {
        var data = JSON.parse(regData);
        var el3 = document.getElementById('sellerLocation');
        if (el3) el3.textContent = data.municipality || 'Biratnagar-4';
    }
}

// Wire up existing buttons
function wireButtons() {
    var tbody = document.getElementById('sellerInventoryBody');
    if (tbody) {
        tbody.querySelectorAll('.update-btn').forEach(function(btn) {
            btn.addEventListener('click', function() {
                var row = btn.closest('tr');
                var material = row ? row.cells[0].textContent : 'Material';
                showUpdateModal(row, material);
            });
        });
    }
    document.querySelectorAll('.respond-btn').forEach(function(btn) {
        btn.addEventListener('click', function() {
            var item = btn.closest('.inquiry-item');
            var buyer = item ? (item.querySelector('strong') ? item.querySelector('strong').textContent : 'Buyer') : 'Buyer';
            var detail = item ? (item.querySelector('span') ? item.querySelector('span').textContent.trim() : '') : '';
            showRespondModal(buyer, detail);
        });
    });
}

// Add Inventory Button
var addInventoryBtn = document.getElementById('addInventoryBtn');
if (addInventoryBtn) addInventoryBtn.addEventListener('click', showAddInventoryModal);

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

// Notification Bell
var notifBtn = document.querySelector('.notification-btn');
if (notifBtn) {
    notifBtn.addEventListener('click', function() {
        var overlay = document.createElement('div');
        overlay.style.cssText = 'position:fixed;inset:0;background:rgba(10,14,20,.7);z-index:1500;';
        var panel = document.createElement('div');
        panel.style.cssText = 'position:fixed;top:70px;right:20px;background:#131e28;border:1px solid #1e2e3c;border-radius:20px;width:300px;padding:20px;z-index:1501;box-shadow:0 16px 40px rgba(0,0,0,.4);';
        panel.innerHTML = '<h4 style="font-weight:600;margin-bottom:14px;">Notifications <span style="background:#e85c5c;color:#fff;padding:2px 8px;border-radius:20px;font-size:.75rem;margin-left:6px;">2</span></h4>' +
            '<div style="display:flex;flex-direction:column;gap:10px;">' +
            '<div style="background:#0a0e14;border-radius:10px;padding:12px;border-left:3px solid #1a7f64;"><strong style="font-size:.85rem;">New Inquiry</strong><p style="color:#8b9aad;font-size:.8rem;margin-top:3px;">Nitesh Shrestha requested 15t Steel MS Plate</p></div>' +
            '<div style="background:#0a0e14;border-radius:10px;padding:12px;border-left:3px solid #e6b85c;"><strong style="font-size:.85rem;">Price Alert</strong><p style="color:#8b9aad;font-size:.8rem;margin-top:3px;">Market price for Copper dropped 2% today</p></div>' +
            '</div>';
        document.body.appendChild(overlay);
        document.body.appendChild(panel);
        overlay.addEventListener('click', function() { overlay.remove(); panel.remove(); });
    });
}

// Logout
var sellerLogout = document.getElementById('sellerLogout');
if (sellerLogout) {
    sellerLogout.addEventListener('click', function() {
        localStorage.removeItem('stockstream_user');
        window.location.href = 'index.html';
    });
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    loadSellerData();
    wireButtons();
    setTimeout(function() {
        showNotification('👋 Welcome! You have 8 active inquiries today.');
    }, 600);
});