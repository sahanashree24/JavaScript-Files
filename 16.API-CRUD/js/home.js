let tblEl = document.querySelector("tbody")

// url 
let URL = "https://crud-user-api-vkjs.onrender.com"

async function getData() {
    await fetch(`${URL}/api/user/all`,{
        method: "GET",
        headers: {
            "content-type": "application/json"
        }
    }).then(res => res.json())
    .then(res => {
        console.log(`users =`, res)
        print(res.users)
    }).catch(err => console.log(err.message))
}

getData()

// print the data
function print(data) {
    data.forEach(item => {
        tblEl.innerHTML += `<tr>
                                <td> ${item.name} </td>
                                <td> ${item.email} </td>
                                <td> ${item.mobile} </td>
                                <td> ${item.age} </td>
                                <td> ${item.role} </td>
                                <td> ${item.address} </td>
                                <td>
                                    <div class="btn-group">
                                        <a href="update.html?id=${item._id}" class="btn success">Edit</a>
                                        <button class="btn danger">Delete</button>
                                    </div>
                                </td>
                            </tr>`;
    })
}