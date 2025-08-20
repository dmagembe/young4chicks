const email = document.getElementById('email');
const password=document.getElementById('password');
const emailError = document.querySelector('.emailError');
const passwordError = document.querySelector('.passwordError')
const form = document.getElementById('form')

form.addEventListener('submit',(e)=>{
    isValid=true;

    
    emailRegex= /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(email.value.trim()===""){
        password.classList.add('error')
        passwordError.textContent('Email is required')
        isValid=false;
    }else if(!emailRegex.test(username.value.trim())){
        email.classList.add('error')
        isValid=false;
    }else{
        email.classList.remove('error')
        emailError.textContent("")
    }
    //password
    if(password.value.trim()===""){ 
        password.classList.add('error');
        passwordError.textContent = "Password is required";
        isValid=false;
    }else{
        password.classList.remove('error')
        passwordError.textContent("")
    }
if(!isValid){
    e.preventDefault();
}
});