// Auth Modal Management
const authModal = document.getElementById('authModal');
const modalClose = document.getElementById('modalClose');
const getStartedBtn = document.getElementById('getStartedBtn');
const heroSignupBtn = document.getElementById('heroSignupBtn');

// Steps
const roleStep = document.getElementById('roleStep');
const buyerSignupStep = document.getElementById('buyerSignupStep');
const sellerSignupStep = document.getElementById('sellerSignupStep');
const loginStep = document.getElementById('loginStep');

// Role Cards
const roleCards = document.querySelectorAll('.role-card');
let selectedRole = null;

// Map Preview
let mapPreview;
function initMapPreview() {
    if (mapPreview) return;
    
    const mapElement = document.getElementById('mapPreview');
    if (!mapElement) return;
    
    mapPreview = L.map('mapPreview').setView([26.4583, 87.2833], 12);
    
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; OpenStreetMap contributors'
    }).addTo(mapPreview);
    
    // Add sample markers for demo
    const suppliers = [
        { name: 'Shree Hari Metals', lat: 26.4650, lng: 87.2750, type: 'steel' },
        { name: 'Eastern Polymer', lat: 26.4700, lng: 87.3000, type: 'polymer' },
        { name: 'Birat Copper', lat: 26.4500, lng: 87.2600, type: 'copper' },
        { name: 'Koshi Chemicals', lat: 26.4750, lng: 87.3100, type: 'chemical' }
    ];
    
    suppliers.forEach(s => {
        L.circleMarker([s.lat, s.lng], {
            radius: 8,
            fillColor: '#1a7f64',
            color: '#fff',
            weight: 2,
            opacity: 1,
            fillOpacity: 0.8
        }).addTo(mapPreview).bindPopup(s.name);
    });
}

// Modal Functions
function openModal() {
    authModal.classList.add('active');
    showStep('roleStep');
    document.body.style.overflow = 'hidden';
    setTimeout(initMapPreview, 100);
}

function closeModal() {
    authModal.classList.remove('active');
    document.body.style.overflow = '';
}

function showStep(stepId) {
    [roleStep, buyerSignupStep, sellerSignupStep, loginStep].forEach(step => {
        if (step) step.classList.add('hidden');
    });
    
    const targetStep = document.getElementById(stepId);
    if (targetStep) targetStep.classList.remove('hidden');
}

// Event Listeners
if (getStartedBtn) getStartedBtn.addEventListener('click', openModal);
if (heroSignupBtn) heroSignupBtn.addEventListener('click', openModal);
if (modalClose) modalClose.addEventListener('click', closeModal);

authModal.addEventListener('click', (e) => {
    if (e.target === authModal) closeModal();
});

// Role Selection
roleCards.forEach(card => {
    card.addEventListener('click', () => {
        roleCards.forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');
        selectedRole = card.dataset.role;
        
        // Auto-advance after selection
        setTimeout(() => {
            if (selectedRole === 'buyer') {
                showStep('buyerSignupStep');
            } else if (selectedRole === 'seller') {
                showStep('sellerSignupStep');
            }
        }, 300);
    });
});

// Back Buttons
document.querySelectorAll('.back-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const target = btn.dataset.back;
        showStep(target);
    });
});

// Switch to Signup from Login
document.getElementById('switchToSignup')?.addEventListener('click', (e) => {
    e.preventDefault();
    showStep('roleStep');
});

// Show Login
document.getElementById('showLogin')?.addEventListener('click', (e) => {
    e.preventDefault();
    showStep('loginStep');
});

// Buyer Signup Submit
document.getElementById('buyerSignupForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Validate passwords match
    const password = document.getElementById('buyerPassword').value;
    const confirm = document.getElementById('buyerConfirm').value;
    
    if (password !== confirm) {
        alert('Passwords do not match!');
        return;
    }
    
    // Collect form data
    const formData = {
        role: 'buyer',
        name: document.getElementById('buyerName').value,
        phone: document.getElementById('buyerPhone').value,
        email: document.getElementById('buyerEmail').value,
        company: document.getElementById('buyerCompany').value,
        pan: document.getElementById('buyerPAN').value,
        vat: document.getElementById('buyerVAT').value,
        regNo: document.getElementById('buyerRegNo').value,
        address: document.getElementById('buyerAddress').value,
        ward: document.getElementById('buyerWard').value,
        municipality: document.getElementById('buyerMunicipality').value,
        password: password,
        submittedAt: new Date().toISOString()
    };
    
    // Store in localStorage (demo)
    localStorage.setItem('stockstream_buyer_registration', JSON.stringify(formData));
    localStorage.setItem('stockstream_user', JSON.stringify({
        role: 'buyer',
        name: formData.name,
        company: formData.company,
        email: formData.email,
        verified: false,
        verificationPending: true
    }));
    
    // Show success and redirect
    alert('✅ Registration submitted successfully! Your documents will be verified within 24-48 hours.');
    closeModal();
    
    // Redirect to buyer dashboard (demo)
    setTimeout(() => {
        window.location.href = 'dashboard-buyer.html';
    }, 1000);
});

// Seller Signup Submit
document.getElementById('sellerSignupForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const password = document.getElementById('sellerPassword').value;
    const confirm = document.getElementById('sellerConfirm').value;
    
    if (password !== confirm) {
        alert('Passwords do not match!');
        return;
    }
    
    // Collect selected materials
    const materials = [];
    document.querySelectorAll('.material-checkboxes input:checked').forEach(cb => {
        materials.push(cb.value);
    });
    
    const formData = {
        role: 'seller',
        contactName: document.getElementById('sellerContactName').value,
        position: document.getElementById('sellerPosition').value,
        phone: document.getElementById('sellerPhone').value,
        email: document.getElementById('sellerEmail').value,
        company: document.getElementById('sellerCompany').value,
        pan: document.getElementById('sellerPAN').value,
        vat: document.getElementById('sellerVAT').value,
        regNo: document.getElementById('sellerRegNo').value,
        address: document.getElementById('sellerAddress').value,
        ward: document.getElementById('sellerWard').value,
        municipality: document.getElementById('sellerMunicipality').value,
        materials: materials,
        password: password,
        submittedAt: new Date().toISOString()
    };
    
    localStorage.setItem('stockstream_seller_registration', JSON.stringify(formData));
    localStorage.setItem('stockstream_user', JSON.stringify({
        role: 'seller',
        name: formData.contactName,
        company: formData.company,
        email: formData.email,
        verified: false,
        verificationPending: true
    }));
    
    alert('✅ Supplier registration submitted! Your documents will be verified within 24-48 hours.');
    closeModal();
    
    setTimeout(() => {
        window.location.href = 'dashboard-seller.html';
    }, 1000);
});

// Login Submit
document.getElementById('loginForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    // Demo login - check localStorage for existing user
    const existingUser = localStorage.getItem('stockstream_user');
    
    if (existingUser) {
        const user = JSON.parse(existingUser);
        if (user.role === 'buyer') {
            window.location.href = 'dashboard-buyer.html';
        } else {
            window.location.href = 'dashboard-seller.html';
        }
    } else {
        // Demo default: go to buyer dashboard
        localStorage.setItem('stockstream_user', JSON.stringify({
            role: 'buyer',
            name: 'Nitesh Shrestha',
            company: 'Shrestha Manufacturing',
            email: email,
            verified: true
        }));
        window.location.href = 'dashboard-buyer.html';
    }
});

// Watch Demo Button
document.getElementById('watchDemoBtn')?.addEventListener('click', () => {
    alert('🎥 Demo Video: See how StockStream eliminates broker markups and provides real-time inventory visibility.');
});

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
    initMapPreview();
    
    // Check if user is already logged in
    const user = localStorage.getItem('stockstream_user');
    if (user) {
        // Could auto-redirect to dashboard
        console.log('User already registered:', JSON.parse(user));
    }
});