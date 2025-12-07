// Object.assign()

let user1 = {
    name: "mary",
    email: "mary123@ymail.com"
}

let user2 = {
    email: "mary12@gmail.com",
    city: "newyork"
}

console.log(`user1 =`,user1)
console.log(`user2 =`,user2)

let res = Object.assign(user1,user2)

console.log(`after =`, res)