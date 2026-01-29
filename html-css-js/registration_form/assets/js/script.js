// Password Toggle
// This function is used to toggle whether the password is visible or hidden
const togglePass = (toggleId, inputId) => {
    const toggle = document.getElementById(toggleId);
    const input = document.getElementById(inputId);

    if (toggle && input) {
        toggle.addEventListener('click', function () {
            // Logic to change input type from 'password' to 'text' and vice versa
            const type = input.getAttribute('type') === 'password' ? 'text' : 'password';
            input.setAttribute('type', type);

            // Toggle the eye icon (fa-eye <-> fa-eye-slash)
            this.classList.toggle('fa-eye-slash');
        });
    }
};

// Activate toggle for both password fields
togglePass('togglePassword', 'password');
togglePass('toggleConfirmPassword', 'confirmPassword');

// Form Validation
document.getElementById('registrationForm').addEventListener('submit', function (e) {
    e.preventDefault(); // Prevent form from refreshing the page

    // Get input values and store them in variables
    const name = document.getElementById('fullname').value.trim();
    const email = document.getElementById('email').value.trim();
    const pass = document.getElementById('password').value;
    const confirmPass = document.getElementById('confirmPassword').value;

    let isValid = true;

    // Name Validation
    if (name === "") {
        showError('nameError', "Name is required");
        isValid = false;
    } else {
        showError('nameError', "");
    }

    // Email Validation (Regex pattern for valid email)
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        showError('emailError', "Enter a valid email");
        isValid = false;
    } else {
        showError('emailError', "");
    }

    // Password Validation
    // Regex: At least 8 characters, 1 Alphabet, 1 Number, 1 Special Character
    const passwordPattern = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/;

    if (pass === "") {
        showError('passError', "Password is required");
        isValid = false;
    } else if (!passwordPattern.test(pass)) {
        // If password does not match the condition, show this error message
        showError('passError', "Must have 8+ chars, 1 letter, 1 number & 1 special char");
        isValid = false;
    } else {
        showError('passError', "");
    }

    // Confirm Password Match Validation
    if (confirmPass === "") {
        showError('confirmError', "Please confirm password");
        isValid = false;
    } else if (confirmPass !== pass) {
        showError('confirmError', "Passwords do not match");
        isValid = false;
    } else {
        showError('confirmError', "");
    }

    // Final Check: If all validations pass, show success alert
    if (isValid) {
        alert("Registration Successful!");
        this.reset(); // Clear all form inputs

        // Reset eye icons and input types back to default 'password'
        document.getElementById('password').setAttribute('type', 'password');
        document.getElementById('confirmPassword').setAttribute('type', 'password');

        // Change icons back to original state
        document.getElementById('togglePassword').classList.remove('fa-eye-slash');
        document.getElementById('toggleConfirmPassword').classList.remove('fa-eye-slash');
    }
});

// This function is used to display inline error messages
function showError(id, message) {
    document.getElementById(id).innerText = message;
}
