
const form = document.getElementById("marksForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    // Get student name
    let name = document.getElementById("name").value.trim();

    // Get subject marks
    let english = Number(document.getElementById("english").value);
    let math = Number(document.getElementById("math").value);
    let science = Number(document.getElementById("science").value);
    let computer = Number(document.getElementById("computer").value);
    let hindi = Number(document.getElementById("hindi").value);

    let marks = [english, math, science, computer, hindi];

    // Validate marks
    if (marks.some(mark => mark < 0 || mark > 100)) {
        alert("Please enter marks between 0 and 100");
        return;
    }

    // Calculate total
    let total = english + math + science + computer + hindi;

    // Calculate percentage
    let percentage = total / 5;

    // Calculate grade
    let grade;

    if (percentage >= 90) {
        grade = "A+";
    }
    else if (percentage >= 80) {
        grade = "A";
    }
    else if (percentage >= 70) {
        grade = "B";
    }
    else if (percentage >= 60) {
        grade = "C";
    }
    else if (percentage >= 40) {
        grade = "D";
    }
    else {
        grade = "Fail";
    }

    // Display result
    document.getElementById("result").innerHTML =
        "<h2>Student Result</h2>" +
        "<p>Name: " + name + "</p>" +
        "<p>Total Marks: " + total + " / 500</p>" +
        "<p>Percentage: " + percentage.toFixed(2) + "%</p>" +
        "<p>Grade: " + grade + "</p>";

});
