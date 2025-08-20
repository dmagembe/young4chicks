const username = document.getElementById('username');
const email = document.getElementById('email');
const contact = document.getElementById('contact');
const age = document.getElementById('age');
const gender = document.getElementById('gender');
const password = document.getElementById('password');
const confirmPassword = document.getElementById('confirmPassword');
const form = document.getElementById('form');
const usernameError = document.querySelector('.usernameError');
const emailError = document.querySelector('.emailError');
const contactError = document.querySelector('.contactError');
const ageError = document.querySelector('.ageError');
const genderError = document.querySelector('.genderError');
const passwordError = document.querySelector('.passwordError');
const confirmPasswordError = document.querySelector('.ConfirmPasswordError');


form.addEventListener('submit', (e) => {
    isValid = true;

    const nameRegex = /^[A-Za-z\s]{4,}$/
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const contactRegex = /^[0-9]{10}$/;
    const ageRegex = /^(?:[1-9]?[0-9]|1[01][0-9]|120)$/


    if (username.value.trim() === "") {
        username.classList.add('error');
        usernameError.textContent = "Username is required";
        isValid = false;
    } else if (!nameRegex.test(username.value.trim())) {
        username.classList.add('error');
        usernameError.textContent = "Username must be at least 4 characters long and contain only letters";
        isValid = false;
    } else {
        username.classList.remove('error');
        username.classList.add('success');
        usernameError.textContent = "";
    }
    // Email validation
    if (email.value.trim() === "") {
        email.classList.add('error');
        emailError.textContent = "Email is required";
        isValid = false;
    } else if (!emailRegex.test(email.value.trim())) {
        email.classList.add('error');
        emailError.textContent = "Invalid email format";
        isValid = false;
    } else {
        email.classList.remove('error');
        email.classList.add('success');
        emailError.textContent = "";
    }
    // gender validation
    if (gender.value.trim() === "") {
        gender.classList.add('error');
        genderError.textContent = "Gender is required";
        isValid = false;
    } else {
        gender.classList.remove('error');
        gender.classList.add('success');
        genderError.textContent = "";
    }
    //age validation
    if (age.value.trim() === "") {
        age.classList.add('error');
        ageError.textContent = "Age is required";
        isValid = false;
    } else if (!ageRegex.test(age.value.trim())) {
        age.classList.add('error');
        ageError.textContent = 'Enter Proper age';
        isValid = false;
    } else {
        age.classList.remove('error');
        age.classList.add('success');
        ageError.textContent = "";
    }

    // Contact validation
    if (contact.value.trim() === "") {
        contact.classList.add('error');
        contactError.textContent = "Phone number is required";
        isValid = false;
    } else if (!contactRegex.test(contact.value.trim())) {
        contact.classList.add('error');
        contactError.textContent = "Contact number must be 10 digits long";
        isValid = false;
    } else {
        contact.classList.remove('error');
        contact.classList.add('success');
        contactError.textContent = "";
    }
    //password validation
    if (password.value.trim() === "") {
        password.classList.add('error');
        passwordError.textContent = "Password is required";
        isValid = false;
    } else if (password.value.length < 8) {
        password.classList.add('error');
        passwordError.textContent = "Password must be at least 8 characters long";
        isValid = false;
    } else if (!/[A-Z]/.test(password.value) || !/[a-z]/.test(password.value)) {
        password.classList.add('error');
        passwordError.textContent = "Password must contain at least one uppercase and one lowercase letter";
        isValid = false;
    } else if (!/\d/.test(password.value)) {
        password.classList.add('error');
        passwordError.textContent = "Password must contain at least one number";
        isValid = false;
    } else {
        password.classList.remove('error');
        password.classList.add('success');
        passwordError.textContent = "";
    }
    // Confirm Password validation
    if (confirmPassword.value.trim() === "") {
        confirmPassword.classList.add('error');
        confirmPasswordError.textContent = "Confirm Password is required";
        isValid = false;
    } else if (confirmPassword.value !== password.value) {
        confirmPassword.classList.add('error');
        confirmPasswordError.textContent = "Passwords do not match";
        isValid = false;
    }
    else {
        confirmPassword.classList.remove('error');
        confirmPassword.classList.add('success');
        confirmPasswordError.textContent = "";
    }
    if (!isValid) {
        e.preventDefault()
    }
})


let verifyPassword = prompt("Enter the password to verify your identity");
if (verifyPassword === "") {
    alert("You must enter a password to proceed.");
} else if (verifyPassword !== "rep1234") {
    alert("Incorrect password. You are not authorized to access this page.");
    window.location.href = "index.html";
} else {
    alert("Password verified. You are authorized to access this page.");
}
