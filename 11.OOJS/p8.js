
let user = {}

Object.defineProperties(user, {
    name: {
        value: "Mike",
        writable: true
    },
    email: {
        value: "mike@gmail.com",
        writable: true
    },
    city: {
        value: "Manglore",
        writable: false
    },
})

console.log(`user = `, user)

user.name= "Tom"
user.email = "tom@gmail.com"
user.city = "bengaluru"

console.log(`after =`, user)