// Promise Constructor 
/* 
    1. decision making logics
    2. api calls

    States
    1. Resolve - onfullfilled() - success - then()
    2. Reject  - onrejected() - error   - catch()
    3. pending  - waiting 
    4. settled - after success or after error
*/

function product(a,b) {
    return new Promise(function(resolve,reject){
        if(typeof a !== "number" || typeof b !== "number") {
            return reject(new Error("error..inputs must be numbers.."))
        }

        resolve(a * b)
    })
}

let out = product("10",5)

out.then(res => {
    console.log(`resolve = `, res)
}).catch(err => {
    console.log(`err =`, err)
})
