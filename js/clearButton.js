// Created 7/6/2025 by Joshua, implement AC button functionality
// Edited 7/6/2025 by Joshua, add the clear function flag
// Edited 7/9/2025 by Joshua, implement Apple logic AC/Backspace toggle

// Used for testing environment, loads Calculator for testing purposes.
if (typeof module !== 'undefined' && typeof require !== 'undefined') {
    Calculator = require('./calculatorTest.js');
}
/**
 * Created 7/6/2025 by Joshua Zhang
 * 
 * Clears all calculator state and resets display to initial state
 * 
 * @modifies currentValue, accumulator, operator, waitingForOperand, operationComplete
 * @ensures calculator is reset to initial state with '0' displayed
 */
Calculator.prototype.clear = function() {
    this.currentValue = '0';
    this.accumulator = 0;
    this.operator = null;
    this.waitingForOperand = false;
    this.operationComplete = false;
    this.updateDisplay();
    this.updateClearButtonText();
};

/**
 * Created 7/9/2025 by Joshua Zhang
 * 
 * Removes the last digit from the current display value
 * 
 * @modifies currentValue
 * @ensures last digit is removed or currentValue is set to '0' if one digit
 */
Calculator.prototype.backspace = function() {
    if (this.currentValue !== '0' && this.currentValue.length > 1) {
        this.currentValue = this.currentValue.slice(0, -1);
    } else {
        this.currentValue = '0';
    }
    this.updateDisplay();
    this.updateClearButtonText();
};

/**
 * Created 7/9/2025 by Joshua Zhang
 * 
 * Updates the clear button text to show 'AC' or '⌫' based on calculator state
 * 
 * @modifies DOM button text content
 * @ensures button shows '⌫' when user can backspace, 'AC' while not in inputing
 */
Calculator.prototype.updateClearButtonText = function() {
    var clearButton = document.querySelector('[name="clear"]');
    if (clearButton) {
        var buttonText = clearButton.querySelector('.button-text');
        if (buttonText) {
            // Show backspace when there's input that can be deleted
            if (this.currentValue !== '0' && !this.operationComplete && !this.waitingForOperand) {
                buttonText.textContent = '⌫';
            } else {
                buttonText.textContent = 'AC';
            }
        }
    }
};

/**
 * Created 7/6/2025 by Joshua Zhang
 * Edited 7/9/2025 by Joshua Zhang - added AC/Backspace functionality
 * 
 * Initializes event listener for the clear button with AC/Backspace toggle
 * 
 * @modifies DOM event listeners for clear button
 * @ensures clear button performs AC or backspace based on current text
 */
function initializeClearButton() {
    var clearButton = document.querySelector('[name="clear"]');
    if (clearButton) {
        clearButton.addEventListener('click', function() {
            var buttonText = clearButton.querySelector('.button-text');
            if (buttonText && buttonText.textContent === '⌫') {
                calculator.backspace();
            } else {
                calculator.clear();
            }
        });
    }
}