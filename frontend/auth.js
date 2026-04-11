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

// Toast Notification
function showToast(message, type) {
    type = type || 'success';
    var existing = document.getElementById('ss-toast');
    if (existing) existing.remove();

    var toast = document.createElement('div');
    toast.id = 'ss-toast';
    var bg = type === 'error' ? '#c0392b' : '#1a7f64';
    toast.style.cssText = 'position:fixed;bottom:28px;right:28px;background:' + bg + ';color:#fff;' +
        'padding:14px 24px;border-radius:40px;font-size:0.95rem;font-weight:500;' +
        'box-shadow:0 8px 24px rgba(0,0,0,0.35);z-index:9999;' +
        'animation:ssSlideUp .3s ease;max-width:380px;line-height:1.4;';
    toast.textContent = message;

    if (!document.getElementById('ss-toast-style')) {
        var s = document.createElement('style');
        s.id = 'ss-toast-style';
        s.textContent = '@keyframes ssSlideUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}';
        document.head.appendChild(s);
    }

    document.body.appendChild(toast);
    setTimeout(function() {
        toast.style.opacity = '0';
        toast.style.transition = 'opacity .3s';
        setTimeout(function() { toast.remove(); }, 300);
    }, 4000);
}

// Success Overlay
function showSuccessOverlay(title, body, btnText, redirect) {
    var overlay = document.createElement('div');
    overlay.style.cssText = 'position:fixed;inset:0;background:rgba(10,14,20,.96);backdrop-filter:blur(8px);' +
        'display:flex;align-items:center;justify-content:center;z-index:2000;padding:20px;';
    overlay.innerHTML = '<div style="background:#131e28;border:1px solid #1e2e3c;border-radius:28px;padding:48px 40px;max-width:460px;width:100%;text-align:center;">' +
        '<div style="width:72px;height:72px;background:rgba(26,127,100,.15);border-radius:50%;display:flex;align-items:center;justify-content:center;margin:0 auto 24px;font-size:2rem;">✅</div>' +
        '<h2 style="font-size:1.6rem;font-weight:700;margin-bottom:12px;">' + title + '</h2>' +
        '<p style="color:#8b9aad;margin-bottom:32px;line-height:1.6;">' + body + '</p>' +
        '<button id="successRedirectBtn" style="background:#1a7f64;color:#fff;border:none;padding:14px 32px;border-radius:40px;font-weight:600;font-size:1rem;cursor:pointer;width:100%;">' + btnText + '</button>' +
        '</div>';
    document.body.appendChild(overlay);
    document.getElementById('successRedirectBtn').addEventListener('click', function() {
        overlay.remove();
        if (redirect) window.location.href = redirect;
    });
}

// Contact Supplier Modal
function showContactModal(supplierName, material, price) {
    var overlay = document.createElement('div');
    overlay.style.cssText = 'position:fixed;inset:0;background:rgba(10,14,20,.96);backdrop-filter:blur(8px);' +
        'display:flex;align-items:center;justify-content:center;z-index:2000;padding:20px;';
    overlay.innerHTML = '<div style="background:#131e28;border:1px solid #1e2e3c;border-radius:24px;padding:36px;max-width:480px;width:100%;position:relative;">' +
        '<button id="closeContact" style="position:absolute;top:16px;right:16px;background:#1e2e3c;border:none;color:#8b9aad;width:36px;height:36px;border-radius:50%;font-size:20px;cursor:pointer;">×</button>' +
        '<div style="display:flex;align-items:center;gap:16px;margin-bottom:24px;">' +
        '<div style="width:56px;height:56px;background:rgba(26,127,100,.15);border-radius:14px;display:flex;align-items:center;justify-content:center;font-size:1.5rem;">📞</div>' +
        '<div><h3 style="font-size:1.2rem;font-weight:700;">' + supplierName + '</h3>' +
        '<p style="color:#8b9aad;font-size:0.85rem;">' + material + ' · ' + price + '</p></div></div>' +
        '<div style="background:#0a0e14;border-radius:14px;padding:20px;margin-bottom:20px;">' +
        '<div style="display:flex;flex-direction:column;gap:10px;">' +
        '<div style="display:flex;justify-content:space-between;"><span style="color:#8b9aad;">Phone</span><span style="color:#1a7f64;font-weight:600;">+977-021-XXXXXX</span></div>' +
        '<div style="display:flex;justify-content:space-between;"><span style="color:#8b9aad;">Email</span><span style="color:#1a7f64;font-weight:600;">supplier@stockstream.np</span></div>' +
        '<div style="display:flex;justify-content:space-between;"><span style="color:#8b9aad;">Response Time</span><span>Within 2 hours</span></div>' +
        '<div style="display:flex;justify-content:space-between;"><span style="color:#8b9aad;">Verification</span><span style="color:#6fcf97;">✓ PAN/VAT Verified</span></div>' +
        '</div></div>' +
        '<textarea placeholder="Optional message to supplier…" style="width:100%;background:#0a0e14;border:1px solid #1e2e3c;border-radius:12px;padding:12px 16px;color:#e6edf3;font-size:0.9rem;font-family:inherit;resize:vertical;min-height:80px;margin-bottom:16px;"></textarea>' +
        '<button id="sendInquiry" style="background:#1a7f64;color:#fff;border:none;padding:14px;border-radius:40px;font-weight:600;font-size:1rem;cursor:pointer;width:100%;">Send Inquiry →</button>' +
        '</div>';
    document.body.appendChild(overlay);
    document.getElementById('closeContact').addEventListener('click', function() { overlay.remove(); });
    overlay.addEventListener('click', function(e) { if (e.target === overlay) overlay.remove(); });
    document.getElementById('sendInquiry').addEventListener('click', function() {
        overlay.remove();
        showToast('✅ Inquiry sent to ' + supplierName + '! They will respond within 2 hours.');
    });
}
window.showContactModal = showContactModal;

// Map Preview
var mapPreview;
function initMapPreview() {
    if (mapPreview) return;
    var mapElement = document.getElementById('mapPreview');
    if (!mapElement) return;

    mapPreview = L.map('mapPreview').setView([26.4583, 87.2833], 12);
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; OpenStreetMap contributors'
    }).addTo(mapPreview);

    var suppliers = [
        { name: 'Shree Hari Metals', lat: 26.4650, lng: 87.2750 },
        { name: 'Eastern Polymer', lat: 26.4700, lng: 87.3000 },
        { name: 'Birat Copper', lat: 26.4500, lng: 87.2600 },
        { name: 'Koshi Chemicals', lat: 26.4750, lng: 87.3100 }
    ];
    suppliers.forEach(function(s) {
        L.circleMarker([s.lat, s.lng], { radius: 8, fillColor: '#1a7f64', color: '#fff', weight: 2, opacity: 1, fillOpacity: 0.8 })
            .addTo(mapPreview).bindPopup(s.name);
    });
}

// Modal Controls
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
    [roleStep, buyerSignupStep, sellerSignupStep, loginStep].forEach(function(step) {
        if (step) step.classList.add('hidden');
    });
    var targetStep = document.getElementById(stepId);
    if (targetStep) targetStep.classList.remove('hidden');
}

// Event Listeners
if (getStartedBtn) getStartedBtn.addEventListener('click', openModal);
if (heroSignupBtn) heroSignupBtn.addEventListener('click', openModal);
if (modalClose) modalClose.addEventListener('click', closeModal);
authModal.addEventListener('click', function(e) { if (e.target === authModal) closeModal(); });

// Role Selection
roleCards.forEach(function(card) {
    card.addEventListener('click', function() {
        roleCards.forEach(function(c) { c.classList.remove('selected'); });
        card.classList.add('selected');
        selectedRole = card.dataset.role;
        setTimeout(function() {
            if (selectedRole === 'buyer') showStep('buyerSignupStep');
            else if (selectedRole === 'seller') showStep('sellerSignupStep');
        }, 300);
    });
});

// Back Buttons
document.querySelectorAll('.back-btn').forEach(function(btn) {
    btn.addEventListener('click', function() { showStep(btn.dataset.back); });
});

// Switch links
var switchToSignup = document.getElementById('switchToSignup');
if (switchToSignup) switchToSignup.addEventListener('click', function(e) { e.preventDefault(); showStep('roleStep'); });
var showLogin = document.getElementById('showLogin');
if (showLogin) showLogin.addEventListener('click', function(e) { e.preventDefault(); showStep('loginStep'); });

// Buyer Signup
var buyerSignupForm = document.getElementById('buyerSignupForm');
if (buyerSignupForm) buyerSignupForm.addEventListener('submit', function(e) {
    e.preventDefault();
    var password = document.getElementById('buyerPassword').value;
    var confirm  = document.getElementById('buyerConfirm').value;
    if (password !== confirm) { showToast('Passwords do not match!', 'error'); return; }

    var formData = {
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

    localStorage.setItem('stockstream_buyer_registration', JSON.stringify(formData));
    localStorage.setItem('stockstream_user', JSON.stringify({
        role: 'buyer', name: formData.name, company: formData.company,
        email: formData.email, verified: false, verificationPending: true
    }));

    closeModal();
    showSuccessOverlay(
        'Registration Submitted!',
        'Your documents will be verified within 24–48 hours. Meanwhile, you can explore your buyer dashboard.',
        'Go to Buyer Dashboard →',
        'dashboardbuyer.html'
    );
});

// Seller Signup
var sellerSignupForm = document.getElementById('sellerSignupForm');
if (sellerSignupForm) sellerSignupForm.addEventListener('submit', function(e) {
    e.preventDefault();
    var password = document.getElementById('sellerPassword').value;
    var confirm  = document.getElementById('sellerConfirm').value;
    if (password !== confirm) { showToast('Passwords do not match!', 'error'); return; }

    var materials = [];
    document.querySelectorAll('.material-checkboxes input:checked').forEach(function(cb) { materials.push(cb.value); });

    var formData = {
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
        role: 'seller', name: formData.contactName, company: formData.company,
        email: formData.email, verified: false, verificationPending: true
    }));

    closeModal();
    showSuccessOverlay(
        'Supplier Registration Submitted!',
        'Your documents will be verified within 24–48 hours. Our team will contact you for document verification.',
        'Go to Supplier Dashboard →',
        'dashboardseller.html'
    );
});

// Login
var loginForm = document.getElementById('loginForm');
if (loginForm) loginForm.addEventListener('submit', function(e) {
    e.preventDefault();
    var email    = document.getElementById('loginEmail').value;
    var password = document.getElementById('loginPassword').value;
    if (!email || !password) { showToast('Please fill in all fields.', 'error'); return; }

    var existingUser = localStorage.getItem('stockstream_user');
    if (existingUser) {
        var user = JSON.parse(existingUser);
        closeModal();
        showToast('Welcome back! Signing you in…');
        setTimeout(function() {
            window.location.href = user.role === 'seller' ? 'dashboardseller.html' : 'dashboardbuyer.html';
        }, 800);
    } else {
        localStorage.setItem('stockstream_user', JSON.stringify({
            role: 'buyer', name: 'Nitesh Shrestha',
            company: 'Shrestha Manufacturing', email: email, verified: true
        }));
        closeModal();
        showToast('Welcome back!');
        setTimeout(function() { window.location.href = 'dashboardbuyer.html'; }, 800);
    }
});

// Watch Demo
var watchDemoBtn = document.getElementById('watchDemoBtn');
if (watchDemoBtn) watchDemoBtn.addEventListener('click', function() {
    var overlay = document.createElement('div');
    overlay.style.cssText = 'position:fixed;inset:0;background:rgba(10,14,20,.97);backdrop-filter:blur(8px);' +
        'display:flex;align-items:center;justify-content:center;z-index:2000;padding:20px;';
    overlay.innerHTML = '<div style="background:#131e28;border:1px solid #1e2e3c;border-radius:24px;padding:40px;max-width:560px;width:100%;text-align:center;position:relative;">' +
        '<button id="closeDemo" style="position:absolute;top:16px;right:16px;background:#1e2e3c;border:none;color:#8b9aad;width:36px;height:36px;border-radius:50%;font-size:20px;cursor:pointer;display:flex;align-items:center;justify-content:center;line-height:1;">×</button>' +
        '<div style="font-size:3rem;margin-bottom:16px;">🎥</div>' +
        '<h2 style="font-size:1.5rem;font-weight:700;margin-bottom:12px;">StockStream Demo</h2>' +
        '<p style="color:#8b9aad;margin-bottom:24px;line-height:1.6;">StockStream eliminates broker markups by giving manufacturers direct access to real-time inventory from verified suppliers within 10km. Save up to 22% on raw material costs.</p>' +
        '<div style="background:#0a0e14;border-radius:16px;padding:24px;margin-bottom:24px;text-align:left;">' +
        '<div style="display:flex;flex-direction:column;gap:12px;">' +
        '<div style="display:flex;gap:12px;align-items:center;"><span style="color:#1a7f64;font-size:1.2rem;">✓</span><span>See 847t of live inventory across 24 verified suppliers</span></div>' +
        '<div style="display:flex;gap:12px;align-items:center;"><span style="color:#1a7f64;font-size:1.2rem;">✓</span><span>Compare broker quotes vs real prices instantly</span></div>' +
        '<div style="display:flex;gap:12px;align-items:center;"><span style="color:#1a7f64;font-size:1.2rem;">✓</span><span>Contact suppliers directly — no middleman fees</span></div>' +
        '</div></div>' +
        '<button id="demoSignupBtn" style="background:#1a7f64;color:#fff;border:none;padding:14px 32px;border-radius:40px;font-weight:600;font-size:1rem;cursor:pointer;width:100%;">Get Started Free →</button>' +
        '</div>';
    document.body.appendChild(overlay);
    document.getElementById('closeDemo').addEventListener('click', function() { overlay.remove(); });
    document.getElementById('demoSignupBtn').addEventListener('click', function() { overlay.remove(); openModal(); });
    overlay.addEventListener('click', function(e) { if (e.target === overlay) overlay.remove(); });
});

// Contact Form Handler
var contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        showToast('📧 Message sent! Our team will respond within 24 hours.');
        contactForm.reset();
    });
}

// Smooth scroll
document.querySelectorAll('.nav-links a[href^="#"]').forEach(function(link) {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        var target = document.querySelector(link.getAttribute('href'));
        if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
});

// Forgot Password
var forgotLink = document.querySelector('.forgot-link');
if (forgotLink) forgotLink.addEventListener('click', function(e) {
    e.preventDefault();
    showToast('Password reset link has been sent to your registered email.');
});

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    initMapPreview();
    var user = localStorage.getItem('stockstream_user');
    if (user) console.log('User already registered:', JSON.parse(user));
});