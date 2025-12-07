// Object.freeze


let user = {
    name: "john",
    email: "john@gmail.com",
    age: 22
}

Object.defineProperty(user,"city", {
    value: "bengaluru",
    writable: true
})

console.log(`before user =`,user)

// freez the object
Object.freeze(user)

// re assign
user.name = "tom";
user.email = "tom@gmail.com"
user.age = 25
user.city = "mysuru"

console.log(`after =`, user)