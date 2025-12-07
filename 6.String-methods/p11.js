// replace and replaceAll()

var str = "ball bat"

console.log(`string= `, str)
console.log(`string= `, str.replace("b", "c"))
console.log(`string= `, str.replaceAll("b", "c"))

console.log(`\n`)

// search()

var msg1 = "javaScript is web scripting language, and also can be used as a server Script too.";

var exp = /script/;

var out = msg1.search(exp)

console.log(`output =`, out) // return index position of the first match