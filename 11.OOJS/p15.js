// __proto__ keyword

let u1 = {
    name: "tom",
    email: "tom@gmail.com"
}
console.log(`u1 =`, u1)

let u2 = {
    mobile: "99008833",
    __proto__: u1
}
console.log(`u2 =`, u2)

let u3 = {
    city: "bengaluru",
    __proto__: u2
}
console.log(`u3 =`, u3)