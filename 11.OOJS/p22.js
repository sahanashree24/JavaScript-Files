
// static keyword
/* 
    1. declare the static method inside the class body 
    2. statc methods cann't called using object of the class
    3. Can be called using Classname itself
    4. "this" keyword is not accessiable inside the static method
*/

class Course {
    constructor(ti,du) {
        console.log('constructor called')
        this.title= ti;
        this.duration = du;
        this.type = "Instructor led..";
    }

    getCourseInfo() {
        document.writeln(`<h2> course title is ${this.title} and duration is ${this.duration} month.. </h2>`)
    }

   static getCourseType() {
        document.writeln(`<h2>Type of the course ${this.type} </h2>`)
    }
}

// static method call
Course.getCourseType()

let x = new Course("JavaScript", 1.5)
x.getCourseInfo()
