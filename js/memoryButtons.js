// Created 07/03/2025 by Paulina Salazar
// Edited 07/05/2025 by Paulina Salazar - added parseFloat and String to get proper number.
// Edited 07/06/2025 by Paulina Salazar - implemented event listeners.
// Edited 07/07/2025 by Paulina Salazar - updated documentation, added memoryButton function, added waitingForOperand to memoryClear().
// Edited 07/08/2025 by Paulina Salazar - implemented cleaner version of event listeners.
// Edited 07/09/2025 by Joshua, add updateClearButtonText
// Edited 07/09/2025 by Paulina Salazar - added Jest test environment requirements.
// Edited 07/09/2025 by Moses Lytle - Changed calculator constructor to use calculatorTest.js

// Used for testing environment, loads Calculator for testing purposes.
if (typeof module !== 'undefined' && typeof require !== 'undefined') {
    Calculator = require('./calculatorTest.js');
}

/**
 * Created 07/03/2025 by Paulina Salazar
 * Edited 07/07/2025 by Paulina Salazar - calculator is ready for operation after memory is cleared
 * 
 * Memory is cleared, used for MC calculator function
 * 
 * @modifies memoryValue with 0
 * @modifies waitingForOperand to true
 * @ensures memoryValue is set to 0, and calculator is ready for operation
 */
Calculator.prototype.memoryClear = function () {
    this.memoryValue = 0;
    this.waitingForOperand = true;
}

/**
 * Created 07/03/2025 by Paulina Salazar
 * Edited 07/05/2025 by Paulina Salazar - changed to return string of value, updated documentation
 * 
 * Recalls the value stored in memory, used for MR calculator function
 * 
 * @modifies currentValue with value from memoryValue
 * @modifies waitingForOperand to true
 * @ensures currentValue is updated to memoryValue, and calculator is ready for operation
 */
Calculator.prototype.memoryRecall = function () {
    this.currentValue = String(this.memoryValue);
    this.waitingForOperand = true;
    this.updateDisplay();
    this.updateClearButtonText();
}

/**
 * Created 07/03/2025 by Paulina Salazar
 * Edited 07/05/2025 by Paulina Salazar - changed to save as float value
 * Edited 07/07/2025 by Paulina Salazar - updated documentation
 * Edited 07/08/2025 by Paulina Salazar - added error handling.
 * 
 * Stores the displayed value in memory, used for MS calculator function
 * 
 * @modifies memoryValue with new value from currentValue
 * @modifies waitingForOperand to true
 * @ensures memoryValue is updated to currentValue, and calculator is ready for operation
 */
Calculator.prototype.memoryStore = function () {
    const newValue = parseFloat(this.currentValue);
    if (isNaN(newValue)) {
        this.currentValue = 'Error';
        this.updateDisplay();
        this.updateClearButtonText();
    } else {
        this.memoryValue = newValue;
        this.waitingForOperand = true;
    }
}

/**
 * Created 07/03/2025 by Paulina Salazar
 * Edited 07/05/2025 by Paulina Salazar - changed to save as float value
 * Edited 07/07/2025 by Paulina Salazar - updated documentation
 * Edited 07/08/2025 by Paulina Salazar - added error handling.
 * 
 * Adds the displayed value and the memory value, updating the memory value, used for M+ calculator function
 * 
 * @modifies memoryValue with new value added from currentValue
 * @modifies waitingForOperand to true
 * @ensures memoryValue is updated with added currentValue, and calculator is ready for operation
 */
Calculator.prototype.memoryAdd = function () {
    const newValue = parseFloat(this.currentValue);
    if (isNaN(newValue)) {
        this.currentValue = 'Error';
        this.updateDisplay();
        this.updateClearButtonText();
    } else {
        this.memoryValue += newValue;
        this.waitingForOperand = true;
    }
}

/**
 * Created 07/03/2025 by Paulina Salazar
 * Edited 07/05/2025 by Paulina Salazar - changed to save as float value
 * Edited 07/07/2025 by Paulina Salazar - updated documentation
 * Edited 07/08/2025 by Paulina Salazar - added error handling.
 * 
 * Subtracts the displayed value from the memory value, updating the memory value, used for M- calculator function
 * 
 * @modifies memoryValue with new value subtracted from currentValue
 * @modifies waitingForOperand to true
 * @ensures memoryValue is updated with subtracted currentValue, and calculator is ready for operation
 */
Calculator.prototype.memorySubtract = function () {
    const newValue = parseFloat(this.currentValue);
    if (isNaN(newValue)) {
        this.currentValue = 'Error';
        this.updateDisplay();
        this.updateClearButtonText();
    } else {
        this.memoryValue -= newValue;
        this.waitingForOperand = true;
    }
}

/**
 * Created 07/08/2025 by Paulina Salazar
 * 
 * Assigns a function to each memory button.
 * 
 * @modifies currentValue or memoryValue with function operation
 * @ensures memory functions (MC, MR, MS, M+, M-) all have an assigned button
 */
Calculator.prototype.memoryFunctions = {
    'memory-clear': Calculator.prototype.memoryClear,
    'memory-recall': Calculator.prototype.memoryRecall,
    'memory-store': Calculator.prototype.memoryStore,
    'memory-add': Calculator.prototype.memoryAdd,
    'memory-subtract': Calculator.prototype.memorySubtract
};

/**
 * Created 07/06/2025 by Paulina Salazar
 * Edited 07/07/2025 by Paulina Salazar - changed attribute names and function name to align with other files
 * Editedf 07/08/2025 by Paulina Salazar - cleaned up implementation
 * 
 * Initializes event listeners for the memory buttons (M+, M-, MC, MS, MR)
 * 
 * @modifies DOM event listeners for M+, M-, MC, MS, and MR buttons
 * @ensures Memory buttons trigger their respective functions
 */
function initializeMemoryButtons() {
    var memoryButtons = document.querySelectorAll('[name^="memory-"]');
    memoryButtons.forEach(function(button) {
        button.addEventListener("click", function() {
            calculator.memoryFunctions[button.getAttribute('name')].call(calculator);
        });
    });
}