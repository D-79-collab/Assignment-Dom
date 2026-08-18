
// Assignment I

let studentName = "Justin";
let mathematics = 40;
let english = 52;
let javascript = 58;
let science  = 85;
let civicEducation = 10;


function checkResult() {

    let totalScore = mathematics + english + javascript + science + civicEducation;

    let averageScore = totalScore / 5;

    let percentage = (totalScore / 500) * 100;

    console.log("");
    console.log(" STUDENT REPORT CARD");
    console.log("");
    console.log("Student Name: " + studentName);
    console.log("");
    console.log("Mathematics: " + mathematics);
    console.log("English: " + english);
    console.log("JavaScript: " + javascript);
    console.log("Science: " + science);
    console.log("Civic: " + civicEducation);
    console.log("");
    console.log("Total Score: " + totalScore);
    console.log("Average Score: " + averageScore.toFixed(2));
    console.log("Percentage: " + percentage.toFixed(2) + "%");
    console.log("");
      
    if (averageScore >= 70) {
        console.log("Grade: A");
    } else if (averageScore >= 60) {
        console.log("Grade: B");
    } else if (averageScore >= 50) {
        console.log("Grade: C");
    } else if (averageScore >= 45) {
        console.log("Grade: D");
    } else if (averageScore >= 40) {
        console.log("Grade: E");
    } else {
        console.log("Grade: F");
    }

    console.log("");

    switch (averageScore) {
        case "Grade A":
            console.log("Congrats; You passed" );            
            break;
        case "Grade B":
            console.log("Congrats; You passed" );            
            break;
        case "Grade C":
            console.log("Congrats; You passed" );            
            break;
        case "Grade D":
            console.log("Sorry, You are a failure" );            
            break;
        case "Grade E":
            console.log("Sorry, You are a failure" );            
            break;
        case "Grade F":
            console.log("Sorry, You are a failure" );            
            break;
    
        default:
            console.log("You are Fresh but broke")
            
    }
    

 if (averageScore >= 50) {
        console.log("Congrats! You Passed.");
    } else {
        console.log("Sorry, You Failed. You're Poor");
    };
}

        
      
checkResult();


// Assignment II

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
console.log("");
console.log("");


