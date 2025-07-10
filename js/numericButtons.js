// Created 7/6/2025 by Joshua, initial implement the numeric button and the listener
// Note: Using decimal as a subclass of number button isn't ideal, decimal have unique logic, and methods will be mixed to handle input
// Edited 7/9/2025 by Joshua, add updateClearButtonText

// Used for testing environment, loads Calculator for testing purposes.
if (typeof module !== 'undefined' && typeof require !== 'undefined') {
    Calculator = require('./calculatorTest.js');
}

/**
 * Created 7/6/2025 by Joshua Zhang
 * Edited 7/6/2025 by Linus Xiong - change to prototype
 * Edited 7/6/2025 by Joshua Zhang - add the case for number input after equal
 * 
 * Handles numeric input from number buttons
 * 
 * @modifies currentValue, accumulator, operationComplete, waitingForOperand
 * @ensures number input handled for all calculator states and situations
 */
Calculator.prototype.inputNumber = function(number) {
    // Case 1: User hit equals and then starts typing a new number
    // Reset everything and start fresh with the new number
    if (this.operationComplete) {
        this.currentValue = String(number);
        this.accumulator = 0;
        this.operationComplete = false;
        this.waitingForOperand = false;
    } 
    // Case 2: User select an operator and now entering the second number
    // Replace the display with the new number (don't append)
    else if (this.waitingForOperand) {
        this.currentValue = String(number);
        this.waitingForOperand = false;
    } 
    // Case 3: User is typing digits for the current number
    // Replace '0' with the digit, or append digit to existing number
    else {
        this.currentValue = this.currentValue === '0' ? String(number) : this.currentValue + number;
    }
    this.updateDisplay();
    this.updateClearButtonText();
};

/**
 * Created 7/6/2025 by Joshua Zhang
 * Edited 7/6/2025 by Linus Xiong - change to prototype
 * 
 * Handle decimal point input from decimal button
 * 
 * @modifies currentValue, accumulator, operationComplete, waitingForOperand
 * @ensures decimal point is added only once
 */
Calculator.prototype.inputDecimal = function() {
    // Case 1: User hit equals and then hit decimal
    // Start a new number with '0.'
    if (this.operationComplete) {
        this.currentValue = '0.';
        this.accumulator = 0;
        this.operationComplete = false;
        this.waitingForOperand = false;
    } 
    // Case 2: User select an operator and then hit decimal
    // Start the second number with '0.'
    else if (this.waitingForOperand) {
        this.currentValue = '0.';
        this.waitingForOperand = false;
    } 
    // Case 3: Adding decimal to current number
    // Only add decimal if the number doesn't have one
    else if (this.currentValue.indexOf('.') === -1) {
        this.currentValue += '.';
    }
    this.updateDisplay();
    this.updateClearButtonText();
};

/**
 * Created 7/6/2025 by Joshua Zhang
 * 
 * Initializes event listeners for numeric and decimal buttons
 * 
 * @modifies DOM event listeners for number and decimal buttons
 * @ensures numeric buttons trigger inputNumber and decimal button triggers inputDecimal
 */
function initializeNumericButtons() {
    //multiple selection for number button
    var numberButtons = document.querySelectorAll('.number-button');
    numberButtons.forEach(function(button) {
        button.addEventListener('click', function() {
            calculator.inputNumber(button.getAttribute('name'));
        });
    });
    
    var decimalButton = document.querySelector('[name="decimal"]');
    if (decimalButton) {
        decimalButton.addEventListener('click', function() {
            calculator.inputDecimal();
        });
    }
}