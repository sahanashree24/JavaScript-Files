// spread and rest operator ...

let sum = 0

// rest operator - parameter to array
function sumOfNum(...x) {
    console.log(`params = `,x)

    x.forEach(item => {
         sum += item;
    })
    console.log(`sum of numbers =`, sum)
}

// parameters
sumOfNum(10,20,30,40,50,60,70,80,90)