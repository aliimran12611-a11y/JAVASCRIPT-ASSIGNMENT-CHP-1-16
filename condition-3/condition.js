let userInput = prompt("Enter traffic signal color");
if (userInput == "Red" || userInput == "red") {
}
else if (userInput == "Yellow" || userInput == "yellow") {
}
else if (userInput == "Green" || userInput == "green") {
}
document.write(`<table border="1" cellspacing="0" cellpadding="25">
    
     <tr>
        <td>Signal color</td>
        <td>Message</td>
     </tr>  

     <tr> 
        <td>Red</td>
        <td>Must Stop</td>
     </tr>

     <tr>   
        <td>Yellow</td>
        <td>Ready to go</td>
     </tr>

     <tr>   
        <td>Green</td>
        <td>Move now</td>
    </tr>
    
    `)