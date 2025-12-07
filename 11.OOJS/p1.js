
// objects - group of properties (key & value pairs)

/* 
    prototype of object

    type name = {
        key: value,
    }

*/

let user = {
    name: "tom",
    age: 22,
    email: "tom@gmail.com",
    isUser: false,
    hobbies: ["riding", "cycling", "driving"],
    bank: {
        title: "State bank of india",
        acc: 12323
    },
    getUserInfo: function() {
        return `user name is ${this.name}`;
    },
    getEmail: () => {
        // this pointer is in accessiable inside arrow function
        document.write(`<h1> email is ${this.email} </h1>`)
    }
}

console.log('name =', user.name) // object.key
console.log(`email =`, user['email']) // object["key"]

document.write(`<h2> age is = ${user.age} </h2>`)
document.write(`<h2> user status = ${user['isUser']} </h2>`)

document.write(`<h2> ${user.getUserInfo()} </h2>`)

user.getEmail()

console.log(`bank title =`, user.bank.title)
console.log(`bank title =`, user["bank"]["title"])