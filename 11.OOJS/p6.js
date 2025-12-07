// Object.defineProperties()

let user = {}

Object.defineProperties(user,{
    "name": {
        value: "John"
    },
    "email": {
        value: "john@gmail.com"
    },
    getUserInfo: {
        value: function() {
            console.log(`username is ${this.name}`)
        }
    },
    getEmail: {
        value: () => {
            // this pointer is disabled inside the arrow function
            return `user email is ${this.email}`
        }
    }
})

console.log(`user =`, user)
console.log(`user name = `, user.name)
console.log(`user email = `, user.email)

user.getUserInfo()
console.log(user.getEmail())