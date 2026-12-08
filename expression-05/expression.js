let subject1 = prompt("Enter a subject");
let subject2 = prompt("Enter a subject");
let subject3 = prompt("Enter a subject");

let totalMarks = 100;

let obt1 = Number(prompt(`Enter an ${subject1} subject obtained marks`));
let obt2 = Number(prompt(`Enter an ${subject2} subject obtained marks`));
let obt3 = Number(prompt(`Enter an ${subject2} subject obtained marks`));

let subtotalmarks = obt1 + obt2 + obt3;

let percentage1 = (obt1 / totalMarks) * 100;
let percentage2 = (obt2 / totalMarks) * 100;
let percentage3 = (obt3 / totalMarks) * 100;

let grandTotal = totalMarks * 3;
let totalObtained = subtotalmarks;
let totalPercentage = (totalObtained / grandTotal) * 100;

document.write(`
<table border="1" cellspacing="0" cellpadding="8">
    <tr>
        <th>Subject</th>
        <th>Total Marks</th>
        <th>Obtained Marks</th>
        <th>Percentage</th>
    </tr>

    <tr>
        <td>${subject1}</td>
        <td>${totalMarks}</td>
        <td>${obt1}</td>
        <td>${percentage1}%</td>
    </tr>

    <tr>
        <td>${subject2}</td>
        <td>${totalMarks}</td>
        <td>${obt2}</td>
        <td>${percentage2}%</td>
    </tr>

    <tr>
        <td>${subject3}</td>
        <td>${totalMarks}</td>
        <td>${obt3}</td>
        <td>${percentage3}%</td>
    </tr>

    <tr>
        <th>Total</th>
        <th>${grandTotal}</th>
        <th>${totalObtained}</th>
        <th>${totalPercentage}%</th>
    </tr>
</table>
`);
