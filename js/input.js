// // Created 7/5/2025 by Moses Lytle - Added initial inputDigit function to calculator prototype to handle digit input
// // Edited 7/6/2025 by Moses Lytle - Added updateDisplay function and event listener for digit buttons
// /**
//  * Created 7/5/2025 by Moses Lytle
//  *
//  * Updates the calculator's display value based on digit input from the user. 
//  *
//  * @ensures Appends the digit to the display string, unless the display is "0" or a new operand is expected.
//  *
//  * @param {string} digit - A digit string between "0" and "9" (or ".")
//  * @modifies this.displayValue, this.waitingForSecondOperand
//  */
// Calculator.prototype.inputDigit = function (digit) {

//     // Prevent multiple decimal input
//     if (digit === "." && this.displayValue.includes(".")) {
//         return;
//     }


//     // Start fresh if we're waiting for the second operand
//     if (this.waitingForSecondOperand) {
//         this.displayValue = digit;
//         this.waitingForSecondOperand = false;
//         return;
//     }


//     // If display is "0", replace it. otherwise append it
//     if (this.displayValue === "0") {
//         this.displayValue = digit;
//     } else {
//         this.displayValue += digit;
//     }

// };


// /**
//  * Created 7/6/2025 by Moses Lytle 
//  * 
//  * Updates the calculator's visual display with the current display value.
//  * 
//  * @ensures DOM element with id="display" tied with calculator.displayValue
//  * @modifies The text content of the id:display element
//  */
// function updateDisplay() {
//     const display = document.querySelector("#display");
//     display.textContent = calculator.displayValue;
// }


// var keys = document.getElementById("calculator-keys");
// var display = document.getElementById("display");

// /**
//  * Created 7/6/2025 by Moses Lytle - Add event listeners to number buttons
//  * 
//  * Sets up digit input event handling for the calculator.
//  * 
//  * @ensures Adds a click listener to #calculator-keys to get the input from the digit buttons. 
//  * @modifies calculator.displayValue, #display text content
//  */
// keys.addEventListener("click", function (clickEvent) {
//     var clickedButton = clickEvent.target;
//     var value = clickedButton.value;

//     if (/\d|\./.test(value)) {
//         calculator.inputDigit(value);
//         display.textContent = calculator.displayValue;
//     }
// }, false);
