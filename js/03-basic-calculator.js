
// ADD A FUNCTION CALLED CALCULATE
function calculate(x, y, operation) {
    let result;
    switch (operation) {
        case "add":
            result = x + y;
            break;
        case "subtract":
            result = x - y;
            break;
        case "multiply":
            result = x * y;
            break;
        case "divide":
            result = x / y;
            break;
        default:
            alert("Error! You must enter add, subtract, multiply, or divide.");
            return null;
    }
    return result;
}

// COLLECT FIRST NUMBER FROM USER
let num1 = parseFloat(prompt("Enter the 1st number:"));

// COLLECT SECOND NUMBER FROM USER
let num2 = parseFloat(prompt("Enter the 2nd number:"));

// COLLECT OPERATION TO PERFORM (+,-,*,/) FROM USER
let operation = prompt("Enter the operation (add, subtract, multiply, divide):").toLowerCase();

// CALL THE FUNCTION AND RETURN THE RESULT WITHIN AN ALERT
let calcOutput = calculate(num1, num2, operation);
if (calcOutput !== null) {
    alert(`The result is: ${calcOutput}`);
}

// Figure out how to make it so that if the user doesn’t enter either add, subtract, multiply, or divide, they are displayed an alert 
// message telling them that. Then you’ll have to rerun the application so that the application asks the user for the numbers and 
// operation once more. You’ll have to add this functionality within a do while loop similarly how the labs were done in the previous 
// lecture.
    // let validInput = false;
    // do {
    //     let num1 = parseFloat(prompt("Enter the 1st number:"));
    //     let num2 = parseFloat(prompt("Enter the 2nd number:"));
    //     let operation = prompt("Enter the operation (add, subtract, multiply, divide):").toLowerCase();
    //     let calcOutput = calculate(num1, num2, operation);
    //     if (calcOutput !== null) {
    //         alert(`The result is: ${calcOutput}`);
    //         validInput = true;
    //     }
    // } while (!validInput);

