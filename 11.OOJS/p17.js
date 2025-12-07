// parameterised constructor

function User(na,em,ag) {
    this.name = na;
    this.email = em;
    this.age = ag;
    this.userInfo = function() {
        document.writeln(`<h3> name = ${this.name}  </h3>`)
    }
}

let x = new User("tom", "tom@gmail.com",22)

console.log(`user =`, x)

x.userInfo()