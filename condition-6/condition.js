let obtainedMark = prompt("Enter your three subject obtain marks.");
let totalMark = prompt("Enter your three subject total marks.");
let percentage = (obtainedMark / totalMark) * 100;
let grade;
let remarks;
if (percentage >= 80) {
    grade = "A-one";
    remarks = "Execllent";
}
else if (percentage >= 70 ) {
    grade = "A";
    remarks = "Good";
}
else if (percentage >= 60) {
    grade = "B";
    remarks = "You need to improve";
}
else if (percentage < 60) {
     grade = "Fail";
    remarks = "Sorry";
}
document.write("<h1>Marks Sheet</h1>");
document.write("Total marks: " + totalMark + "<br>");
document.write("Marks obtained: " + obtainedMark + "<br>");
document.write("Percentage: " + percentage.toFixed(2) + "%<br>");
document.write("Grade: " + grade + "<br>");
document.write("Remarks: " + remarks);