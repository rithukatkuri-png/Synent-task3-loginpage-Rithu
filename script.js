// DOM Elements
const loginForm = document.getElementById('loginForm');
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const togglePasswordBtn = document.getElementById('togglePassword');
const loginBtn = document.querySelector('.login-btn');
const rememberMeCheckbox = document.getElementById('rememberMe');

// Password toggle functionality
togglePasswordBtn.addEventListener('click', function() {
    const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
    passwordInput.setAttribute('type', type);

    // Toggle eye icon
    const icon = this.querySelector('i');
    icon.classList.toggle('fa-eye');
    icon.classList.toggle('fa-eye-slash');
});

// Form validation
function validateForm() {
    let isValid = true;
    const username = usernameInput.value.trim();
    const password = passwordInput.value.trim();

    // Clear previous error messages
    clearErrors();

    // Validate username/email
    if (!username) {
        showError(usernameInput, 'Username or email is required');
        isValid = false;
    } else if (!isValidEmail(username) && !isValidUsername(username)) {
        showError(usernameInput, 'Please enter a valid email or username');
        isValid = false;
    }

    // Validate password
    if (!password) {
        showError(passwordInput, 'Password is required');
        isValid = false;
    } else if (password.length < 6) {
        showError(passwordInput, 'Password must be at least 6 characters');
        isValid = false;
    }

    return isValid;
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function isValidUsername(username) {
    // Username should be 3-20 characters, alphanumeric and underscores only
    const usernameRegex = /^[a-zA-Z0-9_]{3,20}$/;
    return usernameRegex.test(username);
}

function showError(input, message) {
    // Create error message element
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.textContent = message;

    // Style the error message
    errorDiv.style.cssText = `
        color: #ff6b6b;
        font-size: 0.8rem;
        margin-top: 5px;
        animation: slideDown 0.3s ease;
    `;

    // Insert error message after input group
    input.parentNode.appendChild(errorDiv);

    // Add error styling to input
    input.style.borderColor = '#ff6b6b';
    input.style.boxShadow = '0 0 10px rgba(255, 107, 107, 0.3)';
}

function clearErrors() {
    // Remove all error messages
    const errors = document.querySelectorAll('.error-message');
    errors.forEach(error => error.remove());

    // Reset input styling
    const inputs = document.querySelectorAll('input');
    inputs.forEach(input => {
        input.style.borderColor = '';
        input.style.boxShadow = '';
    });
}

// Form submission
loginForm.addEventListener('submit', function(e) {
    e.preventDefault();

    if (validateForm()) {
        // Show loading animation
        loginBtn.classList.add('loading');

        // Simulate login process (replace with actual authentication)
        setTimeout(() => {
            // Hide loading animation
            loginBtn.classList.remove('loading');

            // Show success message (you can replace this with actual redirect)
            showSuccessMessage();

            // Save remember me preference
            if (rememberMeCheckbox.checked) {
                localStorage.setItem('rememberMe', 'true');
                localStorage.setItem('username', usernameInput.value);
            } else {
                localStorage.removeItem('rememberMe');
                localStorage.removeItem('username');
            }
        }, 2000); // Simulate 2 second loading
    }
});

// Success message
function showSuccessMessage() {
    // Create success message
    const successDiv = document.createElement('div');
    successDiv.className = 'success-message';
    successDiv.textContent = 'Login successful! Redirecting...';
    successDiv.style.cssText = `
        background: #4CAF50;
        color: white;
        padding: 10px;
        border-radius: 5px;
        margin-top: 10px;
        text-align: center;
        animation: slideDown 0.3s ease;
    `;

    // Insert success message
    loginForm.appendChild(successDiv);

    // Remove success message after 3 seconds
    setTimeout(() => {
        successDiv.remove();
    }, 3000);
}

// Load saved username if remember me was checked
window.addEventListener('load', function() {
    const rememberMe = localStorage.getItem('rememberMe');
    const savedUsername = localStorage.getItem('username');

    if (rememberMe === 'true' && savedUsername) {
        usernameInput.value = savedUsername;
        rememberMeCheckbox.checked = true;
    }
});

// Add entrance animations to input groups
const inputGroups = document.querySelectorAll('.input-group');
inputGroups.forEach((group, index) => {
    group.style.animationDelay = `${0.3 + index * 0.1}s`;
});

// Add hover effects to social buttons
const socialBtns = document.querySelectorAll('.social-btn');
socialBtns.forEach(btn => {
    btn.addEventListener('click', function() {
        // Add click animation
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = '';
        }, 150);

        // Here you would integrate with actual social login APIs
        console.log(`Logging in with ${this.textContent.trim()}`);
    });
});

// Add CSS for animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideDown {
        from {
            opacity: 0;
            transform: translateY(-10px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    .input-group {
        animation: fadeInUp 0.6s ease-out both;
    }
`;
document.head.appendChild(style);