// Created 7/6/2025 by Joshua, initial implement the equal button and the listener
// Edited 07/06/2025 By Linus Xiong, Remove the switch statement from performCalculation and replace it with a function mapping table
// Edited 07/07/2025 by Paulina Salazar - added memoryValue to calculator.
// Edited 07/09/2025 by Paulina Salazar - export Calculator for testing purposes.
// Edited 7/9/2025 by Joshua, add updateClearButtonText

/**
 * Created 7/6/2025 by Joshua Zhang
 * Edited 7/6/2025 by Linus Xiong - change to prototype
 * 
 * Performs the pending calculation using the stored operator
 * 
 * @modifies currentValue, accumulator, operator, waitingForOperand, operationComplete
 * @ensures calculation is performed and result is displayed if operator exist
 */
Calculator.prototype.calculate = function() {
    if (this.operator && !this.waitingForOperand) {
        var operatorFunc = this.operatorFunctions[this.operator];
        var result = operatorFunc(this.accumulator, parseFloat(this.currentValue));
        this.currentValue = String(result);
        this.accumulator = result;
        this.operator = null;
        this.waitingForOperand = true;
        this.operationComplete = true;
        this.updateDisplay();
        this.updateClearButtonText();
    }
};

/**
 * Created 7/6/2025 by Joshua Zhang
 * 
 * Initializes event listener for the equals button
 * 
 * @modifies DOM event listeners for equals button
 * @ensures equals button triggers calculate function when clicked
 */
function initializeEqualButton() {
    var equalsButton = document.querySelector('[name="equals"]');
    if (equalsButton) {
        equalsButton.addEventListener('click', function() {calculator.calculate();});
    }
}

// Created 07/06/2025 by Linus Xiong
// Edited 7/6/2025 by Joshua, add a flag to track if the calc is completed
// Edited 7/7/2025 by Paulina, added memoryValue.
// Constructor Creation
function Calculator() {
    this.currentValue = '0';
    this.memoryValue = 0;
    this.accumulator = 0;
    this.operator = null;
    this.waitingForOperand = false;
    this.operationComplete = false;
}

// Created 07/06/2025 By Linus Xiong
// Update current value to display
Calculator.prototype.updateDisplay = function() {
    document.getElementsByName('display')[0].textContent = this.currentValue;
};

var calculator = new Calculator();

// Used for testing purposes, must export calculator.
module.exports = Calculator;