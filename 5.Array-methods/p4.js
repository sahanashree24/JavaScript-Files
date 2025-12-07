// object array
var user = [
    {
        id: 1,
        first: "Raju",
        last: "kumar",
        email: "raju@gmail.com"
    },
    {
        id: 2,
        first: "John",
        last: "Michel",
        email: "john@gmail.com"
    },
    {
        id: 3,
        first: "Raju",
        last: "sharma",
        email: "raju123@gmail.com"
    },
    {
        id: 4,
        first: "Chand",
        last: "sharma",
        email: "chandu@gmail.com"
    }
];

console.log(`users =`, user)

// find and filter

// find -> single data
let data = user.find(function (item) {
    return item.id === 3
})

console.log('find = ', data)


//filter - array of object
let fUsers = user.filter(function (item) {
    return item.last === "sharma"
})

console.log('filtered users =', fUsers)