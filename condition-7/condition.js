let secertnumber = 6;
let usernumber = Number(prompt("Guess a Secert Number!"));
if (secertnumber === usernumber) {
    alert("Bingo! Correct answer")
}
else if (usernumber + 1 === secertnumber ) {
    alert("Close enough to the correct answer");
}
else{
    alert("Wrong Answer!!")
}