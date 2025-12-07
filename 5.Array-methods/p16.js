
// Array.of() -> ArrayConstructor - converts parameter to array

let x1 = Array.of('john', 'mark', 'tom', 'jarry')
console.log('x1 = ', x1)


// Array.isArray() -> to check the value is an array or not

var x = 123;
var y = "213";
var z = true;
var b = {
    id: 1,
    name: "john"
}

var nums = [1, 2, 4, 4, 5, 6, 5, 5];

// false
console.log(`x = `, Array.isArray(x))
console.log(`y = `, Array.isArray(y))
console.log(`z = `, Array.isArray(z))
console.log(`b = `, Array.isArray(b))

// true
console.log(`nums = `, Array.isArray(nums))


console.log('\n')

// array.at(position)
// return a value at the specified index
var colors = ["red", "blue", "green", "orange", "black"]
console.log(`colors = `, colors.at(-1)) /* last index */
console.log(`colors = `, colors.at(-2)) /* 2nd last index */

console.log(`colors = `, colors.at(2))


console.log('\n')

// Array.flat()
// returns new array with all sub array elements concatenated into it recursively up to the specified depth

var num1 = [0, 1, 2, [3, 4, [5, 6, [7, 8]]]]

console.log(`num1 = `, num1)
console.log(`num1 = `, num1.flat())
console.log(`num1 = `, num1.flat(Infinity))

console.log('\n')
console.log('first flat =', num1.flat(1))
console.log('first flat =', num1.flat(2))
console.log('first flat =', num1.flat(3))
console.log('first flat =', num1.flat(4))
