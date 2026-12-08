let userTemp = Number(prompt("Enter the current temperature:"));
if (userTemp > 40) {
    alert("It is too hot outside.")
}
else if (userTemp > 30) {
    alert("The Weather today is Normal.")
}
else if (userTemp > 20) {
    alert("Today’s Weather is cool.")
}
else if (userTemp > 10) {
    alert("OMG! Today’s weather is so Cool")
}
else {
    alert("It is freezing cold outside.");
}