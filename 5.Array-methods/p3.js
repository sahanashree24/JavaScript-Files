
// splice(index,delete_count,values)

let course = ["html", "css", "js"]
console.log('courses = ', course)

// add values into array
course.splice(2, 0, "sass", "less", "stylus")
console.log('courses = ', course)

// add the values by removing the existing 
course.splice(2, 1, "bootstrap", "materials css")
console.log('courses = ', course)

// only delete
course.splice(3, 2)
console.log('courses = ', course)



