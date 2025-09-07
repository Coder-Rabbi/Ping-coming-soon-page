const form = document.getElementById("form");
const email = document.getElementById("email");
const errorMsg = document.querySelector(".error");

form.addEventListener("submit",(e) => {
    e.preventDefault();

    const validEmail = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    if( email.value === ""){
        email.classList.add("add-error");
        errorMsg.textContent = "Email field cannot be blank!";
    }
    else if(!validEmail.test(email.value.trim())){
        email.classList.add("add-error");
        errorMsg.textContent = "Please provide a valid email address";
    }
    else{
        email.classList.remove("add-error");
        errorMsg.textContent = "";
    }
})