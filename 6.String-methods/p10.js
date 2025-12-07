
// string match and matchall

var msg = "javscript is front end programming script"

let exp = /programming/;

console.log(`match = `, msg.match(exp)); // first match with index position

var msg1 = "javascript is web SCRIPTING language, and also can be used as a server Script too.";



let exp1 = /script/gi; // gi = global case insensitive

console.log(`match = `, msg1.match(exp1))

let out1 = msg1.matchAll(exp1);
console.log(`matchAll = `, out1)

for (let item of out1) {
    console.log(`item =`, item)
}