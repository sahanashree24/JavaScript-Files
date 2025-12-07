
// reduce(function(accumulator,current){},initial_value)

var nums = [10, 20, 30, 40, 50, 60, 70, 80, 90]

console.log('nums =', nums)

var out = nums.reduce(function (prev, cur) {
    console.log(`acu = ${prev} and cur=${cur}`)
    return prev + cur
}, 0)

console.log('out =', out)