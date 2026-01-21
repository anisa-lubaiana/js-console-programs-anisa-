console.log("Calculate Student Grades");
function calculateGrade(marks) {


    if (marks >= 90) {
        return 'A';
    } else if (marks >= 80) {
        return 'B';
    }               
    else if (marks >= 70) {
        return 'C';
    }
    else if (marks >= 60) {
        return 'D';
    }
    else {
        return 'F';
    }
}

// Example usage:
let studentMarks = 85;
let grade = calculateGrade(studentMarks);
console.log(`The grade for marks ${studentMarks} is: ${grade}`);    