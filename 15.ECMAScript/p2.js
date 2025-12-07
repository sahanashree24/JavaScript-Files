// re assignment to variables

const user = "john";

console.log(`user = `, user)
try {
    // re assignment
user = "tom"
} catch (err) {
    console.log(err)
}

console.log(`user = `, user)


console.log(`\n`)

// const declared object will allow re assignment
const course = {
    title: "javascript"
}
console.log(`before =`, course)

try {
    course.title = "reactjs"
} catch (err) {
    console.log(err)
}

console.log(`after =`, course)