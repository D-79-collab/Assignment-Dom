console.log();
console.log("   Assignment I");
let studentName = "Gabriel Johnson";
let mathScore = 78;
let englishScore = 65;
let javascriptScore = 75;
let scienceScore = 82;


function calculateAverage(mathScore, englishScore, javascriptScore, scienceScore) {
  return ( mathScore + englishScore + javascriptScore + scienceScore  ) / 4;
function getGrade(average) {
  if (average >= 80 && average <= 100) {
    return "A";
  } else if (average >= 70) {
    return "B";
  } else if (average >= 60) {
    return "C";
  } else if (average >= 50) {
    return "D";
  } else if (average >= 40) {
    return "E";
  } else {
    return "F"
  }
}

const average = calculateAverage(mathScore, englishScore, javascriptScore, scienceScore);
const grade = getGrade(average);


let status = average >= 72 ? "You Passed" : "You are a poor failure";

console.log();
console.log("Student Name: " + studentName);
console.log("Math Score: " + mathScore);
console.log("English Score: " + englishScore);
console.log("JavaScript Score: " + javascriptScore);
console.log("Science Score:" + scienceScore);
console.log("");
console.log("Average: " + average.toFixed(2));
console.log();
console.log("Grade: " + grade);
console.log();
console.log("Result: " + status);

//BONUS//
if (average >= 90 && average <= 100) {
  console.log("Excellent! Keep it up.");
}


// Assignment II //

console.log();
console.log("Assignment II");
let accountName = "Okafor Echezona";
let balance = 55000;        
let withdrawalAmount = 12300;
let enteredPin = 2468;
let correctPin = 2468;

const TransactionFee = 100;
const OriginalFee = 20000;

function verifyPin(enteredPin, correctPin) {
  return enteredPin === correctPin;
}

function withdraw(pin, amount, currentBalance) {
  if (!verifyPin(pin, correctPin)) {
    return { success: false, message: "Incorrect PIN.", balance: currentBalance };
  }

  if (amount <= 0) {
    return { success: false, message: "Invalid Withdrawal Amount.", balance: currentBalance };
  }

  if (amount > currentBalance) {
    return { success: false, message: "Insufficient Balance.", balance: currentBalance };
  }

 // BONUS//
  let fee = amount > OriginalFee ? TransactionFee : 0;
  let totalDeduction = amount + fee;

  if (totalDeduction > currentBalance) {
    return { success: false, message: "Insufficient Balance.", balance: currentBalance };
  }

  let newBalance = currentBalance - totalDeduction;
  return { success: true, message: "Withdrawal successful.", balance: newBalance, fee: fee };
}


const result = withdraw(enteredPin, withdrawalAmount, balance);


console.log("Account Name: " + accountName);
console.log();
console.log("Original Balance: $" + balance.toLocaleString());
console.log();
console.log("Withdrawal Amount: $" + withdrawalAmount.toLocaleString());
console.log();
console.log(result.message);

if (result.success) {
  if (result.fee > 0) {
    console.log("Transaction Fee Charged: $" + result.fee);
    console.log();
  }
  console.log("Remaining Balance: $" + result.balance.toLocaleString());
}
}