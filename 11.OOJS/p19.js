// prototype inheritance using __proto__ 

// super constructor
function User() {
    // this.name = "John";
}


User.prototype.name = "Tom";
User.prototype.age = 22;
User.prototype.getUser = function() {
    document.writeln(`<h1>user name is ${this.name} and age ${this.age} years </h1>`)
}

// base constructor
function Base() {

}

Base.prototype.__proto__ = User.prototype

let x = new Base() 

console.log(`ref =`, x)
console.log('name =', x.name)

x.getUser()