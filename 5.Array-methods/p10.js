// array.entries  [[index,value]]

let names = ["john", "tom", "mark"]

console.log(`names =`, names)

let out = names.entries()

console.log(`entries = `, out) // array iterator

// for (let val of array){} -> 
for (let item of out) {
    console.log(item)
}