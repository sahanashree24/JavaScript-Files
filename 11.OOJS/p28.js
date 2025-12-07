// accessor property
// encapsulation

class Course {
    constructor() {
        this.course_title = "";  // alias property of title
    }
    // setter
    set title(val) {
        this.course_title = val
    }

    // getter
    get title() {
        return this.course_title;
    }
}

let x = new Course()
x.title = "JavaScript"

document.writeln(`<h1>course title is ${x.title} </h1>`)