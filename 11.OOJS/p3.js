// Object.getPrototypeOf()

let car = {
    title: "Toyota Innova",
    make: 2025
}

let car1 = Object.create(car)

console.log(`car =`, car)
console.log(`car1 =`, car1)

// return the cloned prototytpe properties
let res = Object.getPrototypeOf(car1)

console.log(`res = `,res)


// Object.setPrototypeOf() -> set the new properties to cloned object

let car2 = Object.setPrototypeOf(car1, {
    color: "red"
})

console.log('after setPrototype =', car2)