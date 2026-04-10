// Price Discovery Chart
let priceChart;

function initPriceChart() {
    const ctx = document.getElementById('priceChart')?.getContext('2d');
    if (!ctx) return;
    
    // Chart data
    const labels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'];
    
    priceChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [
                {
                    label: 'StockStream Price (Verified)',
                    data: [82000, 81500, 80500, 79500, 78800, 78450, 78200, 78000, 77800, 78450],
                    borderColor: '#1a7f64',
                    backgroundColor: 'rgba(26, 127, 100, 0.1)',
                    borderWidth: 3,
                    pointBackgroundColor: '#1a7f64',
                    pointBorderColor: '#fff',
                    pointRadius: 4,
                    pointHoverRadius: 6,
                    tension: 0.3,
                    fill: true
                },
                {
                    label: 'Broker Quote (Inflated)',
                    data: [98000, 97500, 97000, 96500, 96200, 96000, 95800, 95500, 95200, 96000],
                    borderColor: '#e6b85c',
                    backgroundColor: 'transparent',
                    borderWidth: 2,
                    borderDash: [8, 4],
                    pointBackgroundColor: '#e6b85c',
                    pointRadius: 3,
                    tension: 0.3
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    labels: {
                        color: '#8b9aad',
                        usePointStyle: true,
                        boxWidth: 8
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            let label = context.dataset.label || '';
                            if (label) {
                                label += ': ';
                            }
                            label += '₹' + context.parsed.y.toLocaleString() + '/ton';
                            return label;
                        }
                    }
                }
            },
            scales: {
                y: {
                    grid: {
                        color: '#1e2e3c'
                    },
                    ticks: {
                        color: '#8b9aad',
                        callback: function(value) {
                            return '₹' + (value / 1000).toFixed(0) + 'k';
                        }
                    }
                },
                x: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        color: '#8b9aad'
                    }
                }
            }
        }
    });
}

// Update chart based on material selection
function updateChartData(material) {
    if (!priceChart) return;
    
    const datasets = {
        steel: {
            stockstream: [82000, 81500, 80500, 79500, 78800, 78450, 78200, 78000, 77800, 78450],
            broker: [98000, 97500, 97000, 96500, 96200, 96000, 95800, 95500, 95200, 96000]
        },
        polymer: {
            stockstream: [118000, 117000, 115500, 114000, 113200, 112300, 112000, 111500, 111000, 112300],
            broker: [140000, 139000, 138000, 137000, 136000, 135000, 134500, 134000, 133500, 135000]
        },
        copper: {
            stockstream: [910000, 905000, 900000, 898000, 896000, 895200, 894000, 893000, 892000, 895200],
            broker: [1050000, 1045000, 1040000, 1035000, 1030000, 1020000, 1015000, 1010000, 1005000, 1020000]
        }
    };
    
    const data = datasets[material] || datasets.steel;
    
    priceChart.data.datasets[0].data = data.stockstream;
    priceChart.data.datasets[1].data = data.broker;
    priceChart.update();
    
    // Update alert banner
    updateAlertBanner(material);
}

function updateAlertBanner(material) {
    const alertBanner = document.getElementById('priceAlert');
    if (!alertBanner) return;
    
    const alerts = {
        steel: { broker: 96000, actual: 78450, savings: 22 },
        polymer: { broker: 135000, actual: 112300, savings: 17 },
        copper: { broker: 1020000, actual: 895200, savings: 12 }
    };
    
    const alert = alerts[material] || alerts.steel;
    
    alertBanner.innerHTML = `
        <span class="alert-icon">⚠️</span>
        <span>Broker quote: ₹${alert.broker.toLocaleString()}/ton · StockStream price: ₹${alert.actual.toLocaleString()}/ton · <strong>Save ${alert.savings}%</strong></span>
    `;
}

// Material select listener
document.getElementById('materialSelect')?.addEventListener('change', (e) => {
    updateChartData(e.target.value);
});

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
    initPriceChart();
});