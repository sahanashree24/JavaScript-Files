
// array.map(function(val){ }) = it return formated array

// return an formatted array 
var names = ["john", "mark", "tom", "harry", "sam"]

console.log(`names = `, names)

var x1 = names.map(function (val) {
    return "Mr/Miss " + val;
})

console.log('x1 =', x1)