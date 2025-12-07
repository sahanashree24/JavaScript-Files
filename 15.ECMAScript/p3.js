// Default parameters 

function product(a,b=3) {
    return a * b;
}

console.log(`product =`, product(10,5))
console.log(`product =`, product(10)) // NaN