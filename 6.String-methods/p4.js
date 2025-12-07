// string compare

/*
    lexico graphical comparision
     a and b input 
     a > b = 1
     a < b = -1
     a === b = 0
*/

let x = "hello"
let y = "world"
let z = "hello"

function compare(a, b) {
    if (a > b) {
        return 1;
    } else if (a < b) {
        return -1;
    } else if (a === b) {
        return 0
    } else {
        return "invalid input"
    }
}


console.log(`x < y =`, compare(x, y))
console.log(`y > z =`, compare(y, z))
console.log(`x === z =`, compare(x, z))

console.log(`\n`)

// x.localeCompare(y)
console.log(`x < y =`, x.localeCompare(y)) // -1
console.log(`y > z =`, y.localeCompare(z)) // 1
console.log(`x === z =`, x.localeCompare(z)) // 0