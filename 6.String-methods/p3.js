// split method

var str = "welcome to javascript code"

console.log(`string =`, str)

console.log(`split = `, str.split(""))
console.log(`split = `, str.split(" "))

var str1 = "javascript-is-a-scripting-language";

console.log(`str1 = `, str1)
console.log(`str1 = `, str1.split("-"))

let str2 = str1.split("-") // string to array

// join
console.log(`string join =`, str2.join(" ")) // array to string


console.log(`\n`)
// reverse the string

let str4 = "HelloWorld";

console.log(`string = `, str4)
console.log(`split = `, str4.split(''))
console.log(`reverse = `, str4.split('').reverse())
console.log(`join = `, str4.split('').reverse().join(""))


console.log(`\n`)

// reverse the string using loop

function reverseString(str) {
    let out = "";
    for (let i = str.length - 1; i >= 0; i--) {
        out += str[i]
    }
    console.log(`final out =`, out)
}

reverseString("JavaScript")