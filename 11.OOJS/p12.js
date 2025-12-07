// Object.fromEntries()

let car = {
    title: "toyota innova",
    make: 2025,
    color: "white"
}

console.log(`car =`, car)

let res = Object.entries(car)

console.log(`entries =`, res) // array of array

// array of array into entries by passing into Map()
let ent = new Map(res)
console.log(`entries = `, ent) 

// entries into object
let ob = Object.fromEntries(ent)
console.log(`object =`, ob)