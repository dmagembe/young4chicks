const username = document.getElementById('username');
const email = document.getElementById('email');
const contact = document.getElementById('contact');
const gender = document.getElementById('gender');
const age = document.getElementById('age');
const NIN = document.getElementById('NIN');
const recommenderName = document.getElementById('recommenderName');
const recommenderNIN = document.getElementById('recommenderNIN');
const password = document.getElementById('password');
const confirmPassword = document.getElementById('confirmPassword');
const form = document.getElementById('form');
const usernameError = document.querySelector('.usernameError');
const emailError = document.querySelector('.emailError');
const contactError = document.querySelector('.ContactError');
const ageError = document.querySelector('.ageError');
const NINError = document.querySelector('.NINerror');
const genderError = document.querySelector('.genderError');
const recommenderNameError = document.querySelector('.recommenderNameError');
const recommenderNINError = document.querySelector('.recommenderNINerror');
const passwordError = document.querySelector('.passwordError');
const confirmPasswordError = document.querySelector('.ConfirmpasswordError');


form.addEventListener('submit', (e) => {
   let isValid=true;

    const nameRegex=/^[A-Za-z\s]{4,}$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const contactRegex = /^[0-9]{10}$/;
    const ageRegex = /^(1[8-9]|2[0-9]|30)$/; // 18 to 30
    const NINRegex = /^[A-Z0-9]{14}$/; 
    const recommenderNINRegex = /^[A-Z0-9]{14}$/;

    if(username.value.trim()===""){
        username.classList.add('error');
        usernameError.textContent = "Username is required";
        isValid=false;
    }else if(!nameRegex.test(username.value.trim())){
        username.classList.add('error');
        usernameError.textContent = "Username must be at least 4 characters long and contain only letters";
        isValid=false;
    }else{
        username.classList.remove('error');
        username.classList.add('success');
        usernameError.textContent = "";
    }
    // Email validation
    if(email.value.trim()===""){
        email.classList.add('error');
        emailError.textContent = "Email is required";
        isValid=false;
    }else if(!emailRegex.test(email.value.trim())){
        email.classList.add('error');
        emailError.textContent = "Invalid email format";
        isValid=false;
    }else{
        email.classList.remove('error');
        email.classList.add('success');
        emailError.textContent = "";
    }
    // Contact validation
    if(contact.value.trim()===""){
        contact.classList.add('error');
        contactError.textContent = "Contact number is required";
        isValid=false;
    }else if(!contactRegex.test(contact.value.trim())){
        contact.classList.add('error');
        contactError.textContent = "Enter a valid Phone number";
        isValid=false;
    }else{
        contact.classList.remove('error');
        contact.classList.add('success');
        contactError.textContent = "";
    }
    //gender validation
    if(gender.value.trim()===""){
        gender.classList.add('error');
        genderError.textContent = "Gender is required";
        isValid=false;
    }else{
        gender.classList.remove('error');   
        gender.classList.add('success');
        genderError.textContent = "";
    }
    // Age validation
    if(age.value.trim()===""){
        age.classList.add('error');
        ageError.textContent = "Age is required"; 
        isValid=false; 
    }else if(!ageRegex.test(age.value.trim())){
        age.classList.add('error');
        ageError.textContent = "Age must be between 18 and 30"; 
        isValid=false;
    }else{
        age.classList.remove('error'); 
        age.classList.add('success');
        ageError.textContent = "";
    }
    // NIN validation   
    if(NIN.value.trim()===""){
        NIN.classList.add('error');
        NINError.textContent = "NIN is required";
        isValid=false;
    }else if(!NINRegex.test(NIN.value.trim())){
        NIN.classList.add('error');
        NINError.textContent = "NIN must be 14 characters long and contain only letters and numbers";
        isValid=false;
    } else{
        NIN.classList.remove('error');
        NIN.classList.add('success');
        NINError.textContent = "";
    }
    // Recommender Name validation
    if(recommenderName.value.trim()===""){
        recommenderName.classList.add('error');
        recommenderNameError.textContent = "Recommender Name is required";
        isValid=false;
    }else if(!nameRegex.test(recommenderName.value.trim())){
        recommenderName.classList.add('error');
        recommenderNameError.textContent = "Recommender Name must be at least 4 characters long and contain only letters";
        isValid=false;
    } else{
        recommenderName.classList.remove('error');  
        recommenderName.classList.add('success');
        recommenderNameError.textContent = "";
    }
    // Recommender NIN validation
    if(recommenderNIN.value.trim()===""){
        recommenderNIN.classList.add('error');
        recommenderNINError.textContent = "Recommender NIN is required";
        isValid=false;
    }else if(!recommenderNINRegex.test(recommenderNIN.value.trim())){
        recommenderNIN.classList.add('error');
        recommenderNINError.textContent = "Recommender NIN must be 14 characters long and contain only letters and numbers";
        isValid=false;
    } else{
        recommenderNIN.classList.remove('error');
        recommenderNIN.classList.add('success');
        recommenderNINError.textContent = "";
    }
    // Password validation
    if(password.value.trim()===""){ 
        password.classList.add('error');
        passwordError.textContent = "Password is required";
        isValid=false;
    }else if(password.value.length < 8){
        password.classList.add('error');
        passwordError.textContent = "Password must be at least 8 characters long";
        isValid=false;
    }else if(!/[A-Z]/.test(password.value) || !/[a-z]/.test(password.value) ){
        password.classList.add('error');
        passwordError.textContent = "Password must contain at least one uppercase letter, one lowercase letter";
        isValid=false;
    }
    else if(!/\d/.test(password.value)){
        password.classList.add('error');
        passwordError.textContent = "Password must contain at least one number";
        isValid=false;
    }else{
        password.classList.remove('error');
        password.classList.add('success');
        passwordError.textContent = "";
    }
    // Confirm Password validation
    if(confirmPassword.value.trim()===""){      
        confirmPassword.classList.add('error');
        confirmPasswordError.textContent = "Confirm Password is required";
        isValid=false;
    }else if(confirmPassword.value !== password.value){
        confirmPassword.classList.add('error');
        confirmPasswordError.textContent = "Passwords do not match";
        isValid=false;
    }
    else{
        confirmPassword.classList.remove('error');
        confirmPassword.classList.add('success');
        confirmPasswordError.textContent = "";
    }
    if(!isValid){
         e.preventDefault();
    }
})
