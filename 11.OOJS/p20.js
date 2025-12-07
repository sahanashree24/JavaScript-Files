// class 

/* 
    class is group of an objects (states and behaviours)
        state - properties 
        behaviours - methods
*/

class User {
    // default method
    constructor() {
        // property
        this.name = "Henry";
        this.age = 20;
        this.city = "bengaluru";
        this.isUser = false;
        this.hobbies = ["riding", "climbing", "driving"];
        this.bank = {
            accNo: 12345,
            title: "SBI",
            type: "savings bank account"
        }
    }

    // method
    getUser() {
        document.writeln(`<h1>user name is ${this.name}</h1>`)
    }

    getCity() {
        return this.city;
    }
}

let x = new User()

console.log(`object x = `, x)

console.log(`age = `, x.age, "years.")

x.getUser()
console.log(`user city is `, x.getCity())

x.hobbies.forEach(item => {
    document.writeln(`<h3> ${item} </h3>`)
})

document.writeln(`<h3> bank title = ${x.bank.title} </h3>`)