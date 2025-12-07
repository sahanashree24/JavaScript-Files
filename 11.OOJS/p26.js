// super keyword
// class inheritance

// super class
class SuperClass {
    // super class constructor
    constructor(val) {
        console.log(`super class constructor`)
        // super property
        this.title = val;
    }

    // super method
    getInfo() {
        document.writeln(`<h1> the title is ${this.title} </h1>`)
    }
}

// base class 
class BaseClass extends SuperClass {
        constructor(a,b) {
            console.log(`base class constructor`)
             super(a);
             this.title = b;
        }

        getInfo() {
            super.getInfo()
            document.writeln(`<h1> the color is ${this.title} </h1>`)
        }
}

let x = new BaseClass("Toyota Innova", "white")
x.getInfo()