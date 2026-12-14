const form = document.getElementById("registrationForm")
const username = document.getElementById("username")
const email = document.getElementById("email")
const password = document.getElementById("password")
const confpassword = document.getElementById("confpassword")
const agreement = document.getElementById("agreement")
const dob = document.getElementById("dob")

function validate(event){
    event.preventDefault();

    const konfirmasi = confirm("Submit Form?")
    console.log("Konfirmasi: ", konfirmasi)
    
    if (!konfirmasi) {
        return;
    }
    
    let isValid = true;
    
    if(username.value.length < 5){
        alert("Username must have at least 5 characters")
        isValid = false;
        return;
    }

    if(!email.value.endsWith("@gmail.com")){
        alert("Email must end with @gmail.com")
        isValid = false;
        return;
    }

    if(password.value != confpassword.value){
        alert("Password must be the same as the confirm password")
        isValid = false;
        return;
    }

    if(!dob.value){
        alert("Must fill the Date of Birth")
        isValid = false;
        return;
    }

    if(!agreement.checked){
        alert("The terms must be agreed")
        isValid = false;
        return;
    }
    
    if (isValid) {
        alert("Registration successful!");
    }
}

form.addEventListener("submit", validate)