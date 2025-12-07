// object inheritance

let u1 = {
    name: "tom"
}

let u2 = Object.create(u1, {
    age: {
        value: 22
    }
})

console.log('u2 =', u2)
// document.write(`<h2> name = ${u2.name} </h2>`)
// document.write(`<h2> age = ${u2.age} </h2>`)

let u3 = Object.create(u2, {
    email: {
        value: "tom@gmail.com"
    }
})

let u4 = Object.create(u3,{
    city: {
        value: "manglore"
    }
})

// inheritance chain
console.log(`u4 = `, u4)
document.write(`<h2> name = ${u4.name} </h2>`)
document.write(`<h2> age = ${u4.age} </h2>`)
document.write(`<h2> email = ${u4.email} </h2>`)
document.write(`<h2> city = ${u4.city} </h2>`)
