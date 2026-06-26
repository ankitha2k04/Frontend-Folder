class BankBalance {
    #balance
    constructor(balance){
       this.#balance = balance;
    }

    getBalance() {
        return this.#balance;
    }

    deposit(amt) {
        this.#balance += amt
        console.log(`Deposited amount is ${this.#balance}`)
    }
}

let b = new BankBalance(2000);
console.log(b.getBalance());
b.deposit(220);