// script.js

// Inventory Data
const inventoryData = [
    {
        material: 'Steel MS Plate',
        grade: 'IS 2062',
        location: 'Shree Hari Metals',
        stock: 32,
        maxStock: 50,
        price: 78450,
        distance: '2.4 km',
        type: 'steel',
        id: 1
    },
    {
        material: 'HDPE Granules',
        grade: 'Injection Grade',
        location: 'Eastern Polymer',
        stock: 18,
        maxStock: 40,
        price: 112300,
        distance: '5.1 km',
        type: 'polymer',
        id: 2
    },
    {
        material: 'Copper Wire Rod',
        grade: '8mm',
        location: 'Birat Copper Industries',
        stock: 45,
        maxStock: 60,
        price: 895200,
        distance: '3.8 km',
        type: 'copper',
        id: 3
    },
    {
        material: 'Industrial Solvent',
        grade: 'Methylene Chloride',
        location: 'Koshi Chemicals',
        stock: 12,
        maxStock: 25,
        price: 94300,
        distance: '7.2 km',
        type: 'chemical',
        id: 4
    }
];

// Transaction Data
const transactionData = [
    { material: 'Steel Coil', supplier: 'Eastern Steel', amount: '₹2.4L', time: '2h ago' },
    { material: 'PVC Resin', supplier: 'Polymer House', amount: '₹1.8L', time: '5h ago' },
    { material: 'Copper Scrap', supplier: 'Metal Recyclers', amount: '₹3.1L', time: 'Yesterday' }
];

// DOM Elements
const tableBody = document.getElementById('tableBody');
const txList = document.getElementById('txList');
const lastUpdatedSpan = document.getElementById('lastUpdated');
const refreshBtn = document.getElementById('refreshBtn');
const navItems = document.querySelectorAll('.nav-item');
const liveBadge = document.getElementById('liveBadge');

// Format currency (NPR)
function formatNPR(amount) {
    return '₹' + amount.toLocaleString('en-IN');
}

// Format distance with icon
function formatDistance(dist) {
    return dist;
}

// Render inventory table
function renderInventory() {
    if (!tableBody) return;
    
    tableBody.innerHTML = inventoryData.map((item, index) => {
        const stockPercent = (item.stock / item.maxStock) * 100;
        const delayStyle = `animation-delay: ${index * 0.05}s`;
        
        return `
            <tr style="${delayStyle}">
                <td>
                    <div class="material-cell">
                        <span class="material-dot ${item.type}"></span>
                        <div>
                            <div style="font-weight:500; color:#e6edf3;">${item.material}</div>
                            <div style="font-size:0.75rem; color:#8b9aad;">${item.grade}</div>
                        </div>
                    </div>
                </td>
                <td>${item.location}</td>
                <td>
                    <div class="stock-level">
                        <span style="font-weight:500;">${item.stock}t</span>
                        <div class="progress-bar">
                            <div class="progress-fill" style="width: ${stockPercent}%;"></div>
                        </div>
                        <span style="font-size:0.75rem; color:#8b9aad;">/ ${item.maxStock}t</span>
                    </div>
                </td>
                <td class="price-tag">${formatNPR(item.price)}</td>
                <td class="distance">📍 ${item.distance}</td>
                <td>
                    <button class="action-btn" data-id="${item.id}">View →</button>
                </td>
            </tr>
        `;
    }).join('');
    
    // Add click handlers to action buttons
    document.querySelectorAll('.action-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const id = btn.dataset.id;
            const item = inventoryData.find(i => i.id == id);
            if (item) {
                showNotification(`Viewing details for ${item.material} at ${item.location}`);
            }
        });
    });
}

// Render transactions
function renderTransactions() {
    if (!txList) return;
    
    txList.innerHTML = transactionData.map(tx => `
        <div class="tx-item">
            <div class="tx-info">
                <span class="tx-material">${tx.material}</span>
                <span class="tx-supplier">${tx.supplier} · ${tx.time}</span>
            </div>
            <span class="tx-amount">${tx.amount}</span>
        </div>
    `).join('');
}

// Update timestamp
function updateTimestamp() {
    if (!lastUpdatedSpan) return;
    
    const now = new Date();
    const timeStr = now.toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit',
        hour12: true 
    });
    lastUpdatedSpan.textContent = `⏱️ Last updated: Today, ${timeStr}`;
}

// Show notification (subtle feedback)
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        bottom: 24px;
        right: 24px;
        background: #1a7f64;
        color: #e6edf3;
        padding: 12px 20px;
        border-radius: 40px;
        font-size: 0.9rem;
        font-weight: 500;
        box-shadow: 0 8px 20px rgba(0,0,0,0.3);
        z-index: 1000;
        animation: slideUp 0.3s ease;
        border: 1px solid #3aa582;
    `;
    notification.textContent = message;
    
    // Add animation dynamically
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideUp {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transition = 'opacity 0.3s';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Simulate live update (subtle animation on badge)
function pulseLiveBadge() {
    if (!liveBadge) return;
    liveBadge.style.transition = 'transform 0.2s, background 0.2s';
    liveBadge.style.transform = 'scale(1.05)';
    liveBadge.style.background = '#1a5a4a';
    
    setTimeout(() => {
        liveBadge.style.transform = 'scale(1)';
        liveBadge.style.background = '#1a3a2e';
    }, 200);
}

// Refresh data (simulated)
function refreshData() {
    // Animate refresh button
    if (refreshBtn) {
        refreshBtn.style.transform = 'rotate(180deg)';
        refreshBtn.style.transition = 'transform 0.4s ease';
        setTimeout(() => {
            refreshBtn.style.transform = 'rotate(360deg)';
        }, 200);
        setTimeout(() => {
            refreshBtn.style.transform = 'rotate(0deg)';
        }, 500);
    }
    
    // Slightly modify data to simulate update
    inventoryData.forEach(item => {
        item.stock = Math.max(5, Math.min(item.maxStock, item.stock + Math.floor(Math.random() * 5) - 2));
        item.price = item.price + Math.floor(Math.random() * 1000) - 500;
    });
    
    // Re-render
    renderInventory();
    updateTimestamp();
    pulseLiveBadge();
    
    // Show feedback
    showNotification('📊 Ledger updated · 847t visible inventory');
}

// Tab switching
function initTabs() {
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');
            
            const tab = item.dataset.tab;
            showNotification(`Switched to ${tab} view · Coming soon`);
        });
    });
}

// Add row click handlers
function initRowClicks() {
    document.querySelectorAll('.ledger-table tbody tr').forEach(row => {
        row.addEventListener('click', () => {
            const material = row.querySelector('.material-cell div div:first-child')?.textContent;
            if (material) {
                showNotification(`Selected: ${material} · Click "View" for details`);
            }
        });
    });
}

// Simulate periodic updates
let updateInterval;
function startLiveUpdates() {
    updateInterval = setInterval(() => {
        // Subtle price fluctuations
        inventoryData.forEach(item => {
            item.price = item.price + Math.floor(Math.random() * 200) - 100;
        });
        renderInventory();
        pulseLiveBadge();
    }, 15000); // Every 15 seconds
}

// Initialize everything
function init() {
    renderInventory();
    renderTransactions();
    updateTimestamp();
    initTabs();
    
    // Event listeners
    if (refreshBtn) {
        refreshBtn.addEventListener('click', refreshData);
    }
    
    // Re-attach row clicks after render
    setTimeout(initRowClicks, 100);
    
    // Start live updates
    startLiveUpdates();
    
    // Welcome notification
    setTimeout(() => {
        showNotification('🏭 Welcome, Nitesh · 24 suppliers active');
    }, 500);
}

// Run when DOM is ready
document.addEventListener('DOMContentLoaded', init);

// Cleanup on page unload (good practice)
window.addEventListener('beforeunload', () => {
    if (updateInterval) {
        clearInterval(updateInterval);
    }
});