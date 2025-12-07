// Object methods

// object.create()
// clone or copy the prototype of an object

let user = {
    name: "sam",
    age: 22,
    city: "banglore",
    pin: "560008"
}

console.log('user =', user)

let user1 = Object.create(user)

console.log(`cloned object user1 =`, user1)