// Authentication System for AeroPredict
let currentUser = null;
let isLoggedIn = false;

// Initialize authentication system
document.addEventListener('DOMContentLoaded', function() {
    console.log('🔐 Auth system initialized');
    
    // Check if user is already logged in (from localStorage)
    const savedUser = localStorage.getItem('aeroPredictUser');
    if (savedUser) {
            currentUser = JSON.parse(savedUser);
            isLoggedIn = true;
        updateAuthUI();
        removeRestrictions();
        console.log('👤 User already logged in:', currentUser.name);
    }
    
    // Add event listeners for forms
    setupAuthForms();
});

// Setup form event listeners
function setupAuthForms() {
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');
    
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    if (signupForm) {
        signupForm.addEventListener('submit', handleSignup);
    }
}

// Handle login form submission
function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    // Simple validation
    if (!email || !password) {
        showMessage('Please fill in all fields', 'error');
        return;
    }
    
    // Simulate login process
    console.log('🔑 Attempting login for:', email);
    
    // Accept any email/password combination (free login)
    if (email && password) {
        // Create user object
        currentUser = {
            name: email.split('@')[0],
            email: email,
            loginTime: new Date().toISOString()
        };
        
        // Save to localStorage
        localStorage.setItem('aeroPredictUser', JSON.stringify(currentUser));
        localStorage.setItem('isLoggedIn', 'true');
        isLoggedIn = true;
        
        // Update UI
        updateAuthUI();
        closeLoginModal();
        
        // Remove restrictions from cards
        removeRestrictions();
        
        showMessage(`Welcome back, ${currentUser.name}!`, 'success');
        console.log('✅ Login successful');
        return true;
    } else {
        showMessage('Invalid email or password', 'error');
        console.log('❌ Login failed');
        return false;
    }
}

// Handle signup form submission
function handleSignup(e) {
    e.preventDefault();
    
    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('signupConfirmPassword').value;
    
    // Basic validation - only check if fields are not empty
    if (!name || !email || !password || !confirmPassword) {
        showMessage('Please fill in all fields', 'error');
        return;
    }
    
    // Simulate signup process
    console.log('📝 Attempting signup for:', email);
    
    // Create user object
    currentUser = {
        name: name,
        email: email,
        signupTime: new Date().toISOString()
    };
    
    // Save to localStorage
    localStorage.setItem('aeroPredictUser', JSON.stringify(currentUser));
    localStorage.setItem('isLoggedIn', 'true');
    isLoggedIn = true;
    
    // Update UI
        updateAuthUI();
    closeSignupModal();
    
    // Remove restrictions from cards
    removeRestrictions();
    
    showMessage(`Welcome to AeroPredict, ${currentUser.name}!`, 'success');
    console.log('✅ Signup successful');
    return true;
}

// Global login function for external calls
function loginUser(email, password) {
    console.log('🔑 External login call for:', email);
    
    // Accept any email/password combination (free login)
    if (email && password) {
        // Create user object
        currentUser = {
            name: email.split('@')[0] || email,
            email: email,
            loginTime: new Date().toISOString()
        };
        
        // Save to localStorage
        localStorage.setItem('aeroPredictUser', JSON.stringify(currentUser));
        localStorage.setItem('isLoggedIn', 'true');
        isLoggedIn = true;
    
    // Update UI
        updateAuthUI();
        removeRestrictions();
        
        console.log('✅ External login successful');
        return true;
    } else {
        console.log('❌ External login failed');
        return false;
    }
}

// Global signup function for external calls  
function signupUser(name, email, password) {
    console.log('📝 External signup call for:', email);
    
    // Basic validation
    if (!name || !email || !password) {
        console.log('❌ External signup failed - missing fields');
        return false;
    }
    
    // Create user object
    currentUser = {
        name: name,
        email: email,
        signupTime: new Date().toISOString()
    };
    
    // Save to localStorage
    localStorage.setItem('aeroPredictUser', JSON.stringify(currentUser));
    localStorage.setItem('isLoggedIn', 'true');
    isLoggedIn = true;
    
    // Update UI
    updateAuthUI();
    removeRestrictions();
    
    console.log('✅ External signup successful');
    return true;
}

// Update authentication UI
function updateAuthUI() {
    const authButtons = document.querySelector('.auth-buttons');
    
    if (isLoggedIn && currentUser) {
        authButtons.innerHTML = `
            <div class="user-info">
                <span>Welcome, ${currentUser.name}</span>
            </div>
            <button class="auth-btn" onclick="logout()">Logout</button>
        `;
    } else {
        authButtons.innerHTML = `
            <button class="auth-btn" onclick="showLoginModal()">Login</button>
            <button class="auth-btn primary" onclick="showSignupModal()">Sign Up</button>
        `;
    }
}

// Remove restrictions from navigation cards
function removeRestrictions() {
    const restrictedCards = document.querySelectorAll('.nav-card.restricted');
    
    restrictedCards.forEach(card => {
        card.classList.remove('restricted');
        const overlay = card.querySelector('.restricted-overlay');
        if (overlay) {
            overlay.remove();
        }
        
        // Re-enable click functionality
        card.style.cursor = 'pointer';
    });
    
    console.log('🔓 Restrictions removed for logged-in user');
}

// Legacy function - no longer needed with new menu system

// Show login modal
function showLoginModal() {
    const modal = document.getElementById('loginModal');
    if (modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

// Close login modal
function closeLoginModal() {
    const modal = document.getElementById('loginModal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
        
        // Clear form
        const form = document.getElementById('loginForm');
        if (form) {
            form.reset();
        }
    }
}

// Show signup modal
function showSignupModal() {
    const modal = document.getElementById('signupModal');
    if (modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

// Close signup modal
function closeSignupModal() {
    const modal = document.getElementById('signupModal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
        
        // Clear form
        const form = document.getElementById('signupForm');
        if (form) {
            form.reset();
        }
    }
}

// Switch to signup modal
function switchToSignup() {
    closeLoginModal();
    setTimeout(() => {
        showSignupModal();
    }, 300);
}

// Switch to login modal
function switchToLogin() {
    closeSignupModal();
    setTimeout(() => {
    showLoginModal();
    }, 300);
}

// Logout function
function logout() {
    currentUser = null;
    isLoggedIn = false;
    
    // Clear localStorage
    localStorage.removeItem('aeroPredictUser');
    localStorage.removeItem('isLoggedIn');
    
    // Update UI
    updateAuthUI();
    
    // Add restrictions back to cards
    addRestrictions();
    
    showMessage('You have been logged out', 'info');
    console.log('👋 User logged out');
}

// Add restrictions to navigation cards
function addRestrictions() {
    const cards = document.querySelectorAll('.nav-card:not(.dashboard)');
    
    cards.forEach(card => {
        if (!card.classList.contains('restricted')) {
            card.classList.add('restricted');
            
            // Add overlay if not exists
            if (!card.querySelector('.restricted-overlay')) {
                const overlay = document.createElement('div');
                overlay.className = 'restricted-overlay';
                overlay.innerHTML = `
                    <div class="restricted-content">
                        <i class="fas fa-lock"></i>
                        <h4>Login Required</h4>
                        <p>Please login to access this feature</p>
                        <button class="login-prompt" onclick="showLoginModal()">Login Now</button>
                    </div>
                `;
                card.appendChild(overlay);
            }
            
            // Disable click functionality
            card.style.cursor = 'not-allowed';
        }
    });
    
    console.log('🔒 Restrictions added - login required');
}

// Show message to user
function showMessage(message, type = 'info') {
    // Create message element
    const messageEl = document.createElement('div');
    messageEl.className = `message message-${type}`;
    messageEl.textContent = message;
    
    // Style the message
    Object.assign(messageEl.style, {
        position: 'fixed',
        top: '90px',
        right: '20px',
        padding: '12px 20px',
        borderRadius: '8px',
        color: 'white',
        fontWeight: '600',
        zIndex: '3000',
        animation: 'slideInRight 0.3s ease-out',
        maxWidth: '300px',
        wordWrap: 'break-word'
    });
    
    // Set background color based on type
    switch (type) {
        case 'success':
            messageEl.style.background = 'linear-gradient(135deg, #4CAF50 0%, #45a049 100%)';
            break;
        case 'error':
            messageEl.style.background = 'linear-gradient(135deg, #f44336 0%, #da190b 100%)';
            break;
        case 'warning':
            messageEl.style.background = 'linear-gradient(135deg, #ff9800 0%, #f57c00 100%)';
            break;
        default:
            messageEl.style.background = 'linear-gradient(135deg, #2196F3 0%, #1976D2 100%)';
    }
    
    // Add to page
    document.body.appendChild(messageEl);
    
    // Remove after 4 seconds
    setTimeout(() => {
        messageEl.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => {
            if (messageEl.parentNode) {
                messageEl.parentNode.removeChild(messageEl);
            }
        }, 300);
    }, 4000);
}

// Close modals when clicking outside
window.addEventListener('click', function(e) {
    const loginModal = document.getElementById('loginModal');
    const signupModal = document.getElementById('signupModal');
    
    if (e.target === loginModal) {
        closeLoginModal();
    }
    
    if (e.target === signupModal) {
                closeSignupModal();
    }
});

// Add CSS animations for messages
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            opacity: 0;
            transform: translateX(100%);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    @keyframes slideOutRight {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(100%);
        }
    }
    
    .user-info {
        color: white;
        font-weight: 600;
        margin-right: 12px;
        font-size: 0.9rem;
    }
`;
document.head.appendChild(style);

console.log('🔐 Auth system loaded successfully');