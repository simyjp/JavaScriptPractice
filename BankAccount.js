class BankAccount{

    #balance = 2000   //private variable

    deposit(amount){
        this.#balance+=amount
        console.log("Amount Deposited successfully")
    }

    withdraw(addMoney){
        this.#balance-=addMoney
         console.log("Amount Withdrawn successfully")
    }
    checkBalance(){
        console.log("Account Balance is : " +this.#balance)
    }
}

let accnt = new BankAccount()
accnt.deposit(2000)
accnt.checkBalance()
accnt.withdraw(1000)
accnt.checkBalance()