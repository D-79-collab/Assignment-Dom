// ==========================================
// QUESTION 1: NUMBER ANALYZER
// ==========================================

// Variables for storing our calculations
let sum = 0;
let evenCount = 0;
let oddCount = 0;


// FOR LOOP: Count from 1 to 100

for (let i = 1; i <= 100; i++) {

    // Add the current number to the total sum
    sum += i;


    
    // CHECK IF THE NUMBER IS EVEN OR ODD
    
    if (i % 2 === 0) {

        // Display the number as Even
        console.log(i + " - Even");

        // Increase the even number counter
        evenCount++;

    } else {

        // Display the number as Odd
        console.log(i + " - Odd");

        // Increase the odd number counter
        oddCount++;
    }
}



// DISPLAY FINAL RESULTS


console.log("Even Numbers: " + evenCount);
console.log("Odd Numbers: " + oddCount);
console.log("Total Sum: " + sum);



// QUESTION 2: STUDENT SCORE ANALYZER

// Array containing the scores of 10 students
let scores = [45, 78, 92, 34, 67, 88, 51, 73, 29, 95];


// VARIABLES FOR CALCULATIONS

let highest = scores[0];
let lowest = scores[0];
let total = 0;
let passed = 0;
let failed = 0;



// FOR LOOP: GO THROUGH ALL STUDENT SCORES

for (let i = 0; i < scores.length; i++) {

    // Store the current student's score
    let score = scores[i];


   
    // CALCULATE TOTAL SCORE
   
    total += score;


    
    // FIND HIGHEST SCORE
    
    if (score > highest) {
        highest = score;
    }


   
    // FIND LOWEST SCORE
   
    if (score < lowest) {
        lowest = score;
    }


    
    // CHECK PASS OR FAIL
    // 50 AND ABOVE = PASS
    // BELOW 50 = FAIL
    if (score >= 50) {
        passed++;
    } else {
        failed++;
    }


    
    // CALCULATE GRADE
    let grade;

    if (score >= 70) {
        grade = "A";
    } else if (score >= 60) {
        grade = "B";
    } else if (score >= 50) {
        grade = "C";
    } else if (score >= 40) {
        grade = "D";
    } else {
        grade = "F";
    }


    
    // DISPLAY EACH STUDENT'S SCORE AND GRADE
    console.log()
    console.log(
        "Student " + (i + 1) + ": " + score + " - Grade: " + grade
    );
}


// CALCULATE AVERAGE

let average = total / scores.length;



// DISPLAY FINAL RESULTS
console.log();
console.log("Highest Score: " + highest);
console.log("Lowest Score: " + lowest);
console.log();
console.log("Total Score: " + total);
console.log("Average Score: " + average);
console.log("Students Passed: " + passed);
console.log("Students Failed: " + failed);