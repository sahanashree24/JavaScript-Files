// generator functions

function *display() {
    // property 
    yield "red";
    yield "blue";
    yield "white";
    yield "black";
}

let out = display()

console.log(`first = `, out.next())// red
console.log(`second = `, out.next()) // blue
console.log(`third = `, out.next())// white
console.log(`fourth = `, out.next()) // black
console.log(`fifth = `, out.next()) // undefined

for(let x of display()) {
    console.log(`item = `, x)
}