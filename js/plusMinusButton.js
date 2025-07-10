// Created 7/7/2025 by Joshua, initial implement the plus-minus button and the listener
// Edited 7/9/2025 by Joshua, add updateClearButtonText call
// Edited 7/9/2025 by Joshua Zhang, fix updateDisplay to always be called

// Used for testing environment, loads Calculator for testing
if (typeof module !== 'undefined' && typeof require !== 'undefined') {
    Calculator = require('./calculatorTest.js');
}

/**
 * Created 7/7/2025 by Joshua Zhang
 * 
 * Toggles the sign of the current value between positive and negative
 * 
 * @modifies currentValue
 * @ensures currentValue sign is toggled due to the current states
 */
Calculator.prototype.togglePlusMinus = function () {
    if (this.currentValue !== '0') {
        if (this.currentValue.charAt(0) === '-') {
            this.currentValue = this.currentValue.substring(1);
        } else {
            this.currentValue = '-' + this.currentValue;
        }
        this.updateClearButtonText();
    }
    this.updateDisplay();
};

/**
 * Created 7/7/2025 by Joshua Zhang
 * 
 * Initializes event listener for the plus/minus toggle button
 * 
 * @modifies DOM event listeners for plus-minus button
 * @ensures plus-minus button triggers togglePlusMinus function when clicked
 */
function initializePlusMinusButton() {
    var plusMinusButton = document.querySelector('[name="plus-minus"]');
    if (plusMinusButton) {
        plusMinusButton.addEventListener('click', function () {
            calculator.togglePlusMinus();
        });
    }
}