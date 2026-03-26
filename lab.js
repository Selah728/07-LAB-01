// ACTIVITY 1: Declaring Variables: "About Me Builder"

let student = {
    firstName: "Kazandra Athena",
    middleName: "Almendral",
    lastName: "Lacap",
    age: 19,
    course: "Bachelor in Multimedia Arts",
    section: "BMMA 401",
    hobbies: "Illustration, Graphic Design, Motion  Graphics"
}

document.getElementById('studentInfo').innerHTML = `
<p><strong> First Name: </strong>${student.firstName}</p>
<p><strong> Middle Name: </strong>${student.middleName}</p>
<p><strong> Last Name: </strong>${student.lastName}</p>
<p><strong> Age: </strong>${student.age}</p>
<p><strong> Course: </strong>${student.course}</p>
<p><strong> Section: </strong>${student.section}</p>
<p><strong> Hobbies: </strong>${student.hobbies}</p>
`;

// Arithmetic Operations Activity: "Simple Calculator"

function calculate() {
    let num1 = Number(document.getElementById('num1').value);
    let num2 = Number(document.getElementById('num2').value);

    //Addition
    let sum = num1 + num2;

    //Subtraction
    let sub = num1 - num2;

    //Multiplication
    let mult = num1 * num2;

    //Division
    let div = num1 / num2;

    //Modulus (Remainder)
    let mod = num1 % num2;

    console.log("Simple Calculator Results");
    console.log("Number 1: " + num1);
    console.log("Number 2: " + num2);
    console.log("Addition: " + sum);
    console.log("Subtraction: " + sub);
    console.log("Multiplication: " + mult);
    console.log("Division: " + div);
    console.log("Modulus: " + mod);
}

//Clear 
function clearCalc(){
    document.getElementById('num1').value = '';
    document.getElementById('num2').value = '';
    console.clear();
    console.log("Calculator cleared.")
}

// Print numbers in reverse (10 - 1)

/* function printReverse() {
    let result = '';
    for (let i = 10; i >= 1; i--) {
        result += i + ' ';
    }
    console.log("Numbers in reverse: " + result);
} */
    function printReverse(){
        console.log("Printing numbers in reverse (10 to 1):");
        for (let i = 10; i >= 1; i--) {
        console.log(i);
        }
    }

//If-Else Activity: "Mini Grading System"

function gradeIt() {
    let grade = parseFloat(document.getElementById('grade').value);

    var equivalent, remark;

    if (grade >= 97.50){
        equivalent = "1.00"; remark = "Excellent";
    } else if (grade >= 94.50){
        equivalent = "1.25"; remark = "Very Good";
    } else if (grade >= 91.50){
        equivalent = "1.50"; remark = "Very Good";
    } else if (grade >= 86.50){
        equivalent = "1.75"; remark = "Very Good";
    } else if (grade >= 81.50){
        equivalent = "2.00"; remark = "Satisfactory";
    } else if (grade >= 76.00){
        equivalent = "2.25"; remark = "Satisfactory";
    } else if (grade >= 70.50){
        equivalent = "2.50"; remark = "Satisfactory";
    } else if (grade >= 65.00){
        equivalent = "2.75"; remark = "Fair";
    } else if (grade >= 59.50){
        equivalent = "3.00"; remark = "Fair";
    } else {
        equivalent = "5.00"; remark = "Failed";
    }

    console.log(`Grade: ${grade}%, Equivalent: ${equivalent}, Remark: ${remark}`);
}

//clear grade
    function clearGrade(){
        document.getElementById('grade').value = '';
        console.clear();
        console.log("Grading system cleared.");
    }

// Data Grade

/* STI Grading System:
    97.50 - 100% (1.00) Excellent
    94.50 - 97.49% (1.25) Very Good
    91.50 - 94.49% (1.50) Very Good
    86.50 - 91.49% (1.75) Very Good
    81.50 - 86.49% (2.00) Satisfactory
    76.00 - 81.49% (2.25) Satisfactory
    70.50 - 75.99% (2.50) Satisfactory
    65.00 - 70.49% (2.75) Fair
    59.50 - 64.99% (3.00) Fair
    59.49% and below (1.00) Failed
*/