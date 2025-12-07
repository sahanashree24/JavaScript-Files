// sort the given array use marks as ref

let students = [
    { name: "john", marks: 44 },
    { name: "mark", marks: 34 },
    { name: "sam", marks: 55 },
    { name: "anna", marks: 44 },
    { name: "mary", marks: 64 },
    { name: "ava", marks: 34 },
    { name: "steve", marks: 55 }
]

/*
    out = {
        34: [],
        44: [],
        55: [],
        64: []
    }
*/


console.log('students =', students)

function sortHandler(arr, ref) {
    return arr.reduce(function (pre, cur) {
        let val = cur[ref]; // marks value

        if (!pre[val]) {
            pre[val] = []; // marks:[]
        }

        pre[val].push(cur.name)
        return pre
    }, {})
}

let out = sortHandler(students, "marks")
console.log('out =', out)