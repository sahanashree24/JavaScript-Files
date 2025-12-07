// parametersied class with static
class Car {
    constructor(title,company,type,color) {
        this.title = title;
        this.company = company;
        this.type = type;
        this.color = color;
    }

    getCarName() {
        return  "Car name is " + this.title;
    }

    static getCarColor() {
        return "Car color is " + this.color;
    }
}

let x = new Car("Innova", "toyota", "diesel","white");

document.writeln(`<h1> ${x.getCarName()} </h1>`)
// document.write(`<h1> ${x.getCarColor()} </h1>`)

console.log(`static method`, Car.getCarColor())
