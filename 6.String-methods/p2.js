var str = "John";
var str1 = " mathew";

console.log(`concat=`, str.concat(str1)); // John mathew
console.log(`concat=`, str.concat(str1).trim()); // John mathew

let res = str1.trim();

console.log(`concat=`, str.concat(res)); // Johnmathew
