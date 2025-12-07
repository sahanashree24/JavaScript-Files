// user object

let user ={}

Object.defineProperty(user,"firstname",{
    value: "John",
    writable: true
})

console.log(`user name =`, user.firstname)

// re assign the new first name
user.firstname = "mary"

console.log(`after =`, user.firstname)
