/*
    Constructor
    1. Syntax follows the function
    2. Name of the constructor First letter represent in uppercase (but not mandatory)
    3. Constructor cann't return 
    4. Parameter or Non parameter constructor types
    5. "this" keyword is used to create a property of constructor
    6. to access the property of a constructor need to create a ref using new keyword
*/

function Car() {
    this.title = "toyota innova"
    this.make = 2024
    this.color = "white"
    this.getCarInfo = function() {
        return `car title is ${this.title}`
    };
    this.getCarColor = () => {
        console.log(`color of the car is ${this.color}`)
    }
}

let c1 = new Car()

console.log(`ref = `, c1)

document.writeln(`<h3> ${c1.getCarInfo()} </h3>`)
c1.getCarColor()

document.writeln(`<h4> car make year = ${c1.make} </h4>`)