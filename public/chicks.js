const username = document.getElementById('username');
const usernameError = document.querySelector('.usernameError');
const email = document.getElementById('email');
const emailError = document.querySelector('.emailError');
const contact = document.getElementById('contact');
const contactError = document.querySelector('.contactError');
const quantity = document.getElementById('quantity');
const quantityError = document.querySelector('.quantityError');
const type = document.getElementById('type');
const typeError = document.querySelector('.typeError');
const farmerType = document.getElementById('farmerType');
const farmerTypeError = document.querySelector('.farmerTypeError');
const form = document.querySelector('form');



quantity.addEventListener('input', () => {
  const totalPriceElement = document.getElementById('totalPrice');
  const unitPrice = parseInt(document.getElementById('unitPrice').value);
  if (quantity.value) {
    totalPriceElement.value = parseInt(quantity.value) * unitPrice;
  } else {
    totalPriceElement.value = '';
  }
});




form.addEventListener('submit', (e) => {
    isValid = true;

    const nameregex = /^[a-zA-Z\s]{4,}$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const contactRegex = /^[0-9]{10}$/;

    if (username.value.trim() === "") {
        username.classList.add('error');
        usernameError.textContent = "Username is required";
        isValid = false;
    } else if (!nameregex.test(username.value.trim())) {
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
    // Contact validation
    if (contact.value.trim() === "") {
        contact.classList.add('error');
        contactError.textContent = "Phone number is required";
        isValid = false;
    } else if (!contactRegex.test(contact.value.trim())) {
        contact.classList.add('error');
        contactError.textContent = "Enter valid contact";
        isValid = false;
    } else {
        contact.classList.remove('error');
        contact.classList.add('success');
        contactError.textContent = "";
    }
    // Quantity validation
    if (quantity.value.trim() === "") {
        quantity.classList.add('error');
        quantityError.textContent = "Quantity is required";
        isValid = false;
    } else if (isNaN(quantity.value) || quantity.value <= 0) {
        quantity.classList.add('error');
        quantityError.textContent = "Quantity must be a positive number";
        isValid = false;
    } else if (quantity.value > 500) {
        quantity.classList.add('error');
        quantityError.textContent = "Quantity cannot exceed 500";
        isValid = false;
    }
    else if (quantity.value < 100) {
        quantity.classList.add('error');
        quantityError.textContent = "Quantity must be at least 100";
        isValid = false;
    } else {
        quantity.classList.remove('error');
        quantity.classList.add('success');
        quantityError.textContent = "";
    }
    // Type validation
    if (type.value.trim() === "") {
        type.classList.add('error');
        typeError.textContent = "Type of chicks is required";
        isValid = false;
    } else {
        type.classList.remove('error');
        type.classList.add('success');
        typeError.textContent = "";
    }
    // Farmer Type validation
    if (farmerType.value.trim() === "") {
        farmerType.classList.add('error');
        farmerTypeError.textContent = "Farmer type is required";
        isValid = false;
    } else {
        farmerType.classList.remove('error');
        farmerType.classList.add('success');
        farmerTypeError.textContent = "";
    }
     if (isValid) {
    // Submit the form
    // After submission, refresh the page after a delay
    setTimeout(() => {
      window.location.reload();
    }, 1000); // 1 second delay
  } else {
    e.preventDefault();
  }

})