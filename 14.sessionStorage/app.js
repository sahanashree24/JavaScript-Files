let myForm = document.getElementById("myForm")
let nameEl = document.getElementById("name")
let outEl = document.getElementById("output")

myForm.addEventListener("submit", function(e){
    e.preventDefault();
    let name = nameEl.value
    console.log('new data =', name)

    sessionStorage.setItem("user", name)
    alert("user name added")
    window.location.reload()
})


function deleteUser() {
    if(confirm(`Are you sure to delete user?`)) {
        sessionStorage.removeItem("user")
        alert("username deleted")
        window.location.reload()
    } else {
        alert("no operation")
    }
}

function display() {
    if(sessionStorage.getItem("user")) {
        let name = sessionStorage.getItem("user")
        outEl.innerHTML = `<h1> username is ${name} <button onclick="deleteUser()">&times;</button> </h1>`
    } else {
        outEl.innerHTML = `<h1> no username found </h1>`
    }
}

display()
