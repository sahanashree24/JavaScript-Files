
// string.methods(value)

var str = "weclome to javascript class.";

console.log(`string = `, str)

console.log(`charAt(pos) =`, str.charAt(0)) // w
console.log(`charCodeAt(pos) =`, str.charCodeAt(0)) // ascii value in decimal 
console.log(`indexOf(e) =`, str.indexOf("e")) // first position of character
console.log(`lastIndexOf(e) =`, str.lastIndexOf("e")) // last position of character
console.log(`indexOf(a) =`, str.indexOf("a")) // first position of character
console.log(`lastIndexOf(a) =`, str.lastIndexOf("a")) // last position of character

console.log(`\n`)

var str1 = "John is an engineer. JOHN is working in Ibm. john stays in  banglore";

// str.replace(target.value)
console.log(`str1 = `, str1)
console.log(`replace =`, str1.replace("john", "Tom"))
console.log(`replace =`, str1.replace(/john/, "Tom"))  /* /regular expression/ */
console.log(`replace =`, str1.replace(/john/gi, "Tom"))


console.log('\n')

console.log(`slice = `, str.slice(0, 16)) // str.slice(start,end)

var str2 = "Welcometojavascript";
console.log(`substr = `, str2.substr(2, 5)) // str.substr(start,length)
console.log(`substring = `, str2.substring(2, 5)) // str.substring(start,end)