// Script to update all HTML pages with authentication system
const fs = require('fs');
const path = require('path');

// List of HTML files to update
const htmlFiles = [
    'index.html',
    'Healty.html',
    'ChatBot.html',
    'About Us.html',
    'News.html'
];

// CSS and JS files to include
const authCSS = '<link rel="stylesheet" href="auth-styles.css">';
const authJS = '<script src="auth-system.js"></script>';

// Auth buttons HTML
const authButtonsHTML = `
        <div class="auth-buttons">
            <button class="login-btn" onclick="showLoginModal()">Login</button>
            <button class="signup-btn" onclick="showSignupModal()">Sign Up</button>
        </div>`;

// Auth modals HTML
const authModalsHTML = `
    <!-- Include Auth Modals -->
    <div id="loginModal" class="modal">
        <div class="modal-content">
            <div class="modal-header">
                <h2>Login to AeroPredict</h2>
                <span class="close" onclick="closeLoginModal()">&times;</span>
            </div>
            <div class="modal-body">
                <form id="loginForm">
                    <div class="form-group">
                        <label for="loginEmail">Email</label>
                        <input type="email" id="loginEmail" name="email" required>
                    </div>
                    <div class="form-group">
                        <label for="loginPassword">Password</label>
                        <input type="password" id="loginPassword" name="password" required>
                    </div>
                    <div class="form-options">
                        <label class="checkbox-label">
                            <input type="checkbox" id="rememberMe">
                            <span class="checkmark"></span>
                            Remember me
                        </label>
                        <a href="#" class="forgot-password">Forgot Password?</a>
                    </div>
                    <button type="submit" class="submit-btn">Login</button>
                </form>
                <div class="modal-footer">
                    <p>Don't have an account? <a href="#" onclick="closeLoginModal(); showSignupModal();">Sign Up</a></p>
                </div>
            </div>
        </div>
    </div>

    <!-- Signup Modal -->
    <div id="signupModal" class="modal">
        <div class="modal-content">
            <div class="modal-header">
                <h2>Join AeroPredict</h2>
                <span class="close" onclick="closeSignupModal()">&times;</span>
            </div>
            <div class="modal-body">
                <form id="signupForm">
                    <div class="form-group">
                        <label for="signupName">Full Name</label>
                        <input type="text" id="signupName" name="name" required>
                    </div>
                    <div class="form-group">
                        <label for="signupEmail">Email</label>
                        <input type="email" id="signupEmail" name="email" required>
                    </div>
                    <div class="form-group">
                        <label for="signupPassword">Password</label>
                        <input type="password" id="signupPassword" name="password" required>
                    </div>
                    <div class="form-group">
                        <label for="confirmPassword">Confirm Password</label>
                        <input type="password" id="confirmPassword" name="confirmPassword" required>
                    </div>
                    <div class="form-options">
                        <label class="checkbox-label">
                            <input type="checkbox" id="agreeTerms" required>
                            <span class="checkmark"></span>
                            I agree to the <a href="#" class="terms-link">Terms of Service</a> and <a href="#" class="terms-link">Privacy Policy</a>
                        </label>
                    </div>
                    <button type="submit" class="submit-btn">Create Account</button>
                </form>
                <div class="modal-footer">
                    <p>Already have an account? <a href="#" onclick="closeSignupModal(); showLoginModal();">Login</a></p>
                </div>
            </div>
        </div>
    </div>`;

// Page-specific premium features
const pageSpecificFeatures = {
    'index.html': `
        // Index-specific feature updates
        function pageSpecificFeatureUpdate() {
            // Add premium features to navigation cards
            updateNavigationCards();
        }

        function updateNavigationCards() {
            const cards = document.querySelectorAll('.nav-card');
            cards.forEach(card => {
                if (typeof hasPremiumAccess === 'function' && hasPremiumAccess()) {
                    card.classList.remove('premium-feature', 'locked');
                    card.classList.add('unlocked');
                } else {
                    card.classList.add('premium-feature', 'locked');
                    card.classList.remove('unlocked');
                }
            });
        }`,
    
    'Healty.html': `
        // Healthy page-specific feature updates
        function pageSpecificFeatureUpdate() {
            updateHealthCalculator();
            updateNASAFeatures();
        }

        function updateHealthCalculator() {
            const calculator = document.querySelector('.calculator-section');
            if (calculator) {
                if (typeof hasPremiumAccess === 'function' && hasPremiumAccess()) {
                    calculator.classList.remove('premium-feature', 'locked');
                } else {
                    calculator.classList.add('premium-feature', 'locked');
                }
            }
        }

        function updateNASAFeatures() {
            const nasaFeatures = document.querySelectorAll('.nasa-feature');
            nasaFeatures.forEach(feature => {
                if (typeof hasPremiumAccess === 'function' && hasPremiumAccess()) {
                    feature.classList.remove('locked');
                } else {
                    feature.classList.add('locked');
                }
            });
        }`,
    
    'ChatBot.html': `
        // ChatBot-specific feature updates
        function pageSpecificFeatureUpdate() {
            updateChatFeatures();
            updateAIFeatures();
        }

        function updateChatFeatures() {
            const chatInput = document.getElementById('chatInput');
            if (chatInput) {
                if (typeof hasPremiumAccess === 'function' && hasPremiumAccess()) {
                    chatInput.placeholder = 'Ask me anything about air quality...';
                    chatInput.disabled = false;
                } else {
                    chatInput.placeholder = 'Login to unlock AI chat features...';
                    chatInput.disabled = true;
                }
            }
        }

        function updateAIFeatures() {
            const aiFeatures = document.querySelector('.ai-features');
            if (aiFeatures) {
                if (typeof hasPremiumAccess === 'function' && hasPremiumAccess()) {
                    aiFeatures.classList.remove('locked');
                } else {
                    aiFeatures.classList.add('locked');
                }
            }
        }`,
    
    'News.html': `
        // News page-specific feature updates
        function pageSpecificFeatureUpdate() {
            updateNewsFeatures();
            updatePaginationAccess();
        }

        function updateNewsFeatures() {
            const newsCards = document.querySelectorAll('.news-card');
            newsCards.forEach((card, index) => {
                if (index >= 3 && typeof hasPremiumAccess === 'function' && !hasPremiumAccess()) {
                    card.classList.add('premium-feature', 'locked');
                } else {
                    card.classList.remove('premium-feature', 'locked');
                }
            });
        }

        function updatePaginationAccess() {
            const pagination = document.querySelector('.pagination');
            if (pagination) {
                if (typeof hasPremiumAccess === 'function' && hasPremiumAccess()) {
                    pagination.classList.remove('locked');
                } else {
                    pagination.classList.add('locked');
                }
            }
        }`
};

// Function to update a single HTML file
function updateHTMLFile(filename) {
    try {
        const filePath = path.join(__dirname, filename);
        let content = fs.readFileSync(filePath, 'utf8');
        
        // Add CSS link if not present
        if (!content.includes('auth-styles.css')) {
            content = content.replace(
                /<link[^>]*href="[^"]*font-awesome[^"]*"[^>]*>/,
                `$&\n    ${authCSS}`
            );
        }
        
        // Add auth buttons to navbar if not present
        if (!content.includes('auth-buttons')) {
            content = content.replace(
                /(<nav>[\s\S]*?<\/nav>)/,
                `$1\n        ${authButtonsHTML}`
            );
        }
        
        // Add auth modals if not present
        if (!content.includes('loginModal')) {
            // Find the closing body tag and insert modals before it
            content = content.replace(
                /(<\/body>)/,
                `${authModalsHTML}\n$1`
            );
        }
        
        // Add auth system JS if not present
        if (!content.includes('auth-system.js')) {
            content = content.replace(
                /(<\/head>)/,
                `    ${authJS}\n$1`
            );
        }
        
        // Add page-specific features
        if (pageSpecificFeatures[filename]) {
            if (!content.includes('pageSpecificFeatureUpdate')) {
                content = content.replace(
                    /(<script[^>]*>)/,
                    `$1\n        ${pageSpecificFeatures[filename]}`
                );
            }
        }
        
        // Write back to file
        fs.writeFileSync(filePath, content);
        console.log(`✅ Updated ${filename}`);
        
    } catch (error) {
        console.error(`❌ Error updating ${filename}:`, error.message);
    }
}

// Update all files
console.log('🚀 Starting authentication system update for all pages...');
htmlFiles.forEach(updateHTMLFile);
console.log('✅ Authentication system update completed!');

module.exports = { updateHTMLFile, htmlFiles };
