// prototype keyword

function Car(){}

// Constructor.prototype.property = value;
Car.prototype.title = "mahindra thar"
Car.prototype.color = "red"
Car.prototype.model = 2025
Car.prototype.type = "diesel"
Car.prototype.getCarInfo = function() {
    document.writeln(`<h3> car title = ${this.title} </h3>`)
}

let x = new Car();

console.log(`car ref = `, x)
x.getCarInfo()