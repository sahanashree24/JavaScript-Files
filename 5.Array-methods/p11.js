
// array every

let ageGroup = [18, 21, 1, 1, 51, 18, 21, 5, 18, 7, 10];

function check(age) {
    return age >= 18
}

let x1 = ageGroup.every(check) // false
console.log(`x1 = ${x1}`)

let ageGroup1 = [18, 19, 20, 42, 32]

let x2 = ageGroup1.every(check) // true
console.log('x2 = ', x2)

// array some
let x3 = ageGroup.some(check)
console.log('some x3 =', x3)

let ageGroup2 = [12, 4, 5, 6, 9, 8]
let x4 = ageGroup2.some(check)
console.log('some x4 =', x4)