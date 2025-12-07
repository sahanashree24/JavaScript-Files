
// super class 
class Wallet {
    constructor(ba) {
        this.balance = ba;
    }

    debit(val) {
        if(this.balance < val) {
            document.writeln(`<h1>Sorry.. Insufficient balance. $&#8377; ${this.balance}. </h1>`)
        } else {
            this.balance -= val;
            document.writeln(`<h1> Amount &#8377; ${val} debited. Balance is &#8377; ${this.balance}. </h1>`)
        }
    }

    credit(val){
        this.balance += val;
        document.writeln(`<h1> Amount &#8377; ${val} credited. Balance is &#8377; ${this.balance}. </h1>`)
    }

    showBalance() {
        document.writeln(`<h1> Balance is &#8377; ${this.balance}. </h1>`)
    }
}

class User extends Wallet {
    constructor(na,amt) {
        super(amt)
        this.name= na;
    }

    getUser() {
        document.writeln(`<h1> Username is ${this.name}..your account details are.. </h1>`)
        super.showBalance()
    }
}

let u1 = new User("John",12345)
u1.getUser()

u1.debit(245.45)

u1.credit(999.94)