// block bindings - scope of the variable

/* 
    var - global scope
    let
    const - local scope variables
*/

try {
    
if(true) {
    let x = 120;
    console.log(`block scope x =`, x)
} 

console.log(`global scope x =`, x)

} catch (err) {
    console.log(`error =`,err)    
}

console.log(`\n`)

//no declaration
try{
    var count = 12;
    console.log(`before count =`, count)

    // re assign and re declare
    var count = 40
    console.log(`after =`, count)
}catch(err) {
    console.log(err)
}

console.log(`\n`)

// re declaration is not possible with var but possible with let
let num = 34
if(true) {
    let num = 45;
    console.log(`block num =`, num)
}
console.log(`global num =`, num)