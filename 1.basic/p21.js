// function definition
function sum(a,b) {
    document.write(`<h3> sum = ${a + b} </h3>`)
}

sum(10,20)
sum(25,62)

// function expression - arrow function
var product = (a,b) => {
    document.write(`<h3>product = ${a * b} </h3>`)
}

product(10,5)

// function expression - const local
var diff = function (a,b) {
    document.write(`<h3> diff = ${a - b } </h3>`)
}

diff(20,5)

// by type
// parameter return function

function getName(name) {
    return `My name is ${name}`
}

document.write(`<h3> ${getName("John")} </h3>`)
document.write(`<h3> ${getName()} </h3>`)

// paramter non-return function
function getEmail(email) {
    document.write(`<h3> user email is ${email} </h3>`)
}

getEmail("john@gmail.com")
getEmail()

// non-parameter return function
function mod() {
    var x = 20;
    var y = 3;
    return `mod of x%y is ${x%y}`;
}

document.write(`<h3> ${mod()} </h3>`)

// non-parameter non-return function
function percent() {
    var p = 40;

    document.write(`<h3>percent ${p / 100}%</h3>`)
}

percent()