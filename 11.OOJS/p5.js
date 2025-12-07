// Object.defineProperty(obj,key,value)

// is used to set the key and value outside the object

let course = {}

// assignment
// course.title = "javascript"
// course.duration = "1month"

console.log(`course = `, course)

Object.defineProperty(course, "title", {
    value: "react"
})
Object.defineProperty(course, "duration", {
    value: "1.5month"
})

console.log(`course = `, course)