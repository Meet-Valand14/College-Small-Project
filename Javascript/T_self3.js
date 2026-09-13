// ask name,course,confirmation 

let name=prompt("Student Name: ");
let course=prompt("Your Course: ");
let confirmation=prompt("YES / NO: ");

if(confirmation.toLowerCase()== "yes" )  // Check if confirmation is yes.. And toLowerCase() makes YES, Yes and yes same
{
    document.write("Registration Successful!<br>");
    document.write("Welcome "+ name + "<br>");
    document.write("You have successfully registered for " + course + "<br>");
}
else
{
    document.write("Registration Cancelled.");
}