const form = document.getElementById("loginForm");
const email = document.getElementById("email");
const password = document.getElementById("password");

form.addEventListener("submit", function(e){

e.preventDefault();

let isValid = true;

clearErrors();

if(email.value.trim() === ""){
showError(email,"Username or Email is required");
isValid = false;
}
else{
showSuccess(email);
}

if(password.value.trim() === ""){
showError(password,"Password is required");
isValid = false;
}
else if(password.value.length < 6){
showError(password,"Password must be at least 6 characters");
isValid = false;
}
else{
showSuccess(password);
}

if(isValid){

alert("Login Successful!");

/* Redirect to home page */
window.location.href = "home.html";

}

});

function showError(input,message){

input.classList.add("error");

const small =
input.parentElement.parentElement.querySelector("small");

small.innerText = message;
}

function showSuccess(input){
input.classList.add("success");
}

function clearErrors(){

document.querySelectorAll("small")
.forEach(item=>item.innerText="");

email.classList.remove("error","success");
password.classList.remove("error","success");

}

const togglePassword =
document.getElementById("togglePassword");

togglePassword.addEventListener("click",()=>{

if(password.type==="password"){

password.type="text";

togglePassword.classList.remove("fa-eye");
togglePassword.classList.add("fa-eye-slash");

}else{

password.type="password";

togglePassword.classList.remove("fa-eye-slash");
togglePassword.classList.add("fa-eye");

}

});