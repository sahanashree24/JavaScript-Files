let userForm = document.getElementById("userForm")
let nameEl = document.getElementById("name")
let emailEl = document.getElementById("email")
let mobileEl = document.getElementById("mobile")
let ageEl = document.getElementById("age")
let roleEl = document.getElementById("role")
let addressEl = document.getElementById("address")

// url 
let URL = "https://crud-user-api-vkjs.onrender.com"

userForm.addEventListener("submit", function(e){
    e.preventDefault();
    let data = {
        name: nameEl.value,
        email: emailEl.value,
        mobile: mobileEl.value,
        age: ageEl.value,
        role: roleEl.value,
        address: addressEl.value
    };

    console.log(`new user =`, data)
});