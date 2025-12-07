// copywithin

let colors = ["red", "green", "blue", "white"]

console.log(`before = `, colors)

// array.copyWithin(target,source)
colors.copyWithin(2, 0)

console.log('after = ', colors)

console.log('\n')

let nums = [1, 2, 3, 4, 5, 6, 7]

console.log('nums =', nums)

nums.copyWithin(4, 1)

console.log(`nums =`, nums)