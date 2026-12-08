let num = prompt("Enter A Number");
if (num === "" || num === null) {
    num = 5;
}
else{
    num = Number(num);
}

document.write(`<h1>Multiplication Table of ${num} </h1>`);

for(i = 1; i <= 10; i++){
    document.write(`${num} x ${i} = ${num * i} <br>`);
}