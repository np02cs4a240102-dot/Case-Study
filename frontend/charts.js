// script.js - General site utilities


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