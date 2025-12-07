
// sort using localcompare

let tech = ["html", "css", "javascript", "react", "java", "express", "nodejs", "python"]

console.log(`string = `, tech)

let res = tech.sort(function (a, b) {
    return a.localeCompare(b)
})

console.log(`sorted =`, res)