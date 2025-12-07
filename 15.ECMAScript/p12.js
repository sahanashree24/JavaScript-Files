// api calls using fetch method

let url = "https://dummyjson.com"

// request
let out = fetch(`${url}/users`).then(res => res.json())

// handle the responses
out.then(res => {
    console.log(`resolved =`, res)
}).catch(err => {
    console.log(`rejected =`,err)
})