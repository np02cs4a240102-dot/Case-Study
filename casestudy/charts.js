// script.js - General site utilities

// Inventory Data (for any listing pages)
const inventoryData = [
    { material: 'Steel MS Plate', grade: 'IS 2062', location: 'Shree Hari Metals', stock: 32, maxStock: 50, price: 78450, distance: '2.4 km', type: 'steel', id: 1 },
    { material: 'HDPE Granules', grade: 'Injection Grade', location: 'Eastern Polymer', stock: 18, maxStock: 40, price: 112300, distance: '5.1 km', type: 'polymer', id: 2 },
    { material: 'Copper Wire Rod', grade: '8mm', location: 'Birat Copper Industries', stock: 45, maxStock: 60, price: 895200, distance: '3.8 km', type: 'copper', id: 3 },
    { material: 'Industrial Solvent', grade: 'Methylene Chloride', location: 'Koshi Chemicals', stock: 12, maxStock: 25, price: 94300, distance: '7.2 km', type: 'chemical', id: 4 }
];

// Format currency
function formatNPR(amount) {
    return '₹' + amount.toLocaleString('en-IN');
}

// Show notification
function showNotification(message, type) {
    type = type || 'success';
    var existing = document.getElementById('ss-global-toast');
    if (existing) existing.remove();
    var toast = document.createElement('div');
    toast.id = 'ss-global-toast';
    var bg = type === 'error' ? '#c0392b' : '#1a7f64';
    toast.style.cssText = 'position:fixed;bottom:24px;right:24px;background:' + bg + ';color:#fff;padding:12px 20px;border-radius:40px;z-index:9999;font-weight:500;box-shadow:0 6px 20px rgba(0,0,0,0.3);';
    toast.textContent = message;
    document.body.appendChild(toast);
    setTimeout(function() { toast.remove(); }, 3000);
}

console.log('StockStream · Nepal Industrial Ledger · Ready');