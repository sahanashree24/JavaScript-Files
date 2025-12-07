// accessor properties 
// get and set

let user = {
    name: "tom",
    surName: "mathew"
}

Object.defineProperty(user,"fullname",{
    get: function(){
        return this.name + " " + this.surName;
    },
    set: function(val){
        [this.name,this.surName] = val.split(" ")
    }
})

console.log('fullname =', user.fullname)

user.surName = "henry"

console.log('fullname =', user.fullname)

user.name = "mac"

console.log('fullname =', user.fullname)