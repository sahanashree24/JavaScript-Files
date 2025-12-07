
let regForm = document.getElementById("regForm")
let nameEl = document.getElementById("name")
let emailEl = document.getElementById("email")
let passEl = document.getElementById("pass")
let tblRow = document.getElementById("userInfo")
let subBtn = document.querySelector(".success")

// to handle edit operation
let isEdit = false
let editUserId = false

//read the data from the localstorage
let users = localStorage.getItem("users") ? JSON.parse(localStorage.getItem("users")) : [];

regForm.addEventListener("submit", function(e){
    e.preventDefault();
 
    if(isEdit) {
        // update logic
        let data = {
            id: editUserId,
            name: nameEl.value,
            email: emailEl.value,
            password: passEl.value
        };
    
        console.log(`update data =`, data)
        
        let userIndex = users.findIndex(item => item.id == editUserId)
        users.splice(userIndex,1,data)
        localStorage.setItem("users", JSON.stringify(users))
        alert("user info updated successfully")
        window.location.reload()

    } else {
        // create logic
        let data = {
            id: Math.floor(Math.random() * 10000),
            name: nameEl.value,
            email: emailEl.value,
            password: passEl.value
        };
    
        console.log(`new data =`, data)
        // to check if email id is already exists or not 
        let extEmail = users.find(item => item.email === emailEl.value)
        if(extEmail) {
            alert(`${emailEl.value} already exists..`)
        } else {
            users.push(data);
            //store the data into local storage
            localStorage.setItem("users", JSON.stringify(users));
            alert("new user data registered successfully");
            window.location.reload();
        }
    }

});

// edit handler 
function editHandler(id) {
    isEdit = true
    let single = users.find(item => item.id == id);
    editUserId = single.id
    nameEl.value = single.name;
    emailEl.value = single.email;
    passEl.value = single.password;
    subBtn.value = "Update User";
}


// delete user
function deleteUser(id) {
    if(window.confirm(`Are you sure to delete user ${id}?`)) {
        let userIndex = users.findIndex(item => item.id == id)
        // delete user
        users.splice(userIndex,1)

        // save in localstorage
        localStorage.setItem("users", JSON.stringify(users))
        alert("user info deleted successfully")
        window.location.reload()
    }
}


// to read the data from localstorage and display the data
(function(){
     users.forEach(item => {
            tblRow.innerHTML += `<tr>
                                    <td> ${item.id} </td>
                                    <td> ${item.name } </td>
                                    <td> ${item.email } </td>
                                    <td> ${item.password } </td>
                                    <td>
                                        <div class="btn-group">
                                              <button onclick="editHandler(${item.id})" class="btn success">Edit</button>
                                              <button onclick="deleteUser(${item.id})" class="btn clear">Delete</button>
                                        </div>
                                    </td>
                                </tr>`
     })
})()