let balance = 100000;

let withdrawalAmount = 35000;
console.log();
console.log();


    if (withdrawalAmount <= 0) {
    console.log("Invalid Amount.");
} else if (withdrawalAmount <= balance) {
    balance -= withdrawalAmount;

    console.log("Withdrawal Successful.");
    console.log("Remaining Balance: $" + balance);
} else {
    console.log("Insufficient Funds.");
};


 