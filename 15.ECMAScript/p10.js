// function hoisting

// call
product(20,3)

// local function body
function product(a,b) {
    console.log(`product =`, a * b)
}

// arrow function throws ref error
// let product = (a,b) => {
//     console.log(`product =`, a * b)
// }

// const local throws ref error
// let product = function (a,b) {
//     console.log(`product =`, a * b)
// }
