/* 
    Digital Wallet class
        amount -> prop
    methods
        credit(val)  -> add amount
        debit(val) -> withdraw amount
        showBalance()
*/

class Wallet {
    constructor(num) {
        this.amount = num;
    }

    // withdraw
    debit(val) {
        if(this.amount < val) {
            document.writeln("<h3>sorry.. insufficient balance..!</h3>")
            this.showBalance()
        } else {
            this.amount -= val;
            document.writeln(`<h3> Amount of &#8377;${val} debited from wallet.</h3>`);
            this.showBalance()
        }
    }

    // deposit
    credit(val) {
        this.amount += val;
        document.writeln(`<h3> Amount of &#8377;${val} credited to wallet.</h3>`);
        this.showBalance()
    }

    showBalance() {
        document.writeln(`<h3>Amount in wallet is &#8377;${this.amount}. </h3>`)
    }
}

let n = new Wallet(1000);
n.showBalance()
n.credit(200.34)
n.debit(455.66);
n.debit(855.66);