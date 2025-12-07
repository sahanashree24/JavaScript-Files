// Unshift and shilft 
// First in First out

let colors = ["red"]
console.log('colors =', colors)

colors.unshift("blue")
console.log('colors =', colors)

colors.unshift("green")
console.log('colors =', colors)

colors.unshift("yellow")
console.log('colors =', colors)

let x1 = colors.shift()
console.log('colors =', colors)
console.log('x1 =', x1)

let x2 = colors.shift()
console.log('colors =', colors)
console.log('x2 =', x2)
