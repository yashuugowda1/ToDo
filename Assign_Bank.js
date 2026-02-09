let BankAcc={
name:"Yash",
AccNo:7889654123,
IFSC:"CNRB789654",
branch:"Infantry",
balance:1000,

deposit:function(amount)
{
this.balance+=amount
console.log("Amount deposited : "+ amount)
},

balanceEnquiry:()=>
{
console.log("Available Balance is : "+BankAcc.balance)
},

withdraw:function(amount)
{
if(amount>this.balance){
console.log("Insufficient Balance")
}
else{
this.balance-=amount;
console.log("Amount Withdrawn : "+amount)
}
},
}

//console.log(BankAcc)
BankAcc.deposit(1000)
BankAcc.balanceEnquiry()
BankAcc.withdraw(1000)
