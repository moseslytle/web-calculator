// Created 7/6/2025 by Joshua, initial implement the basic operator functionality
// Edited 07/06/2025 by Linus Xiong, remove the switch statement from performCalculation and replace it with a function mapping table.
// Edited 7/6/2025 by Joshua, add the clear function
// Edited 7/9/2025 by Joshua, add updateClearButtonText
// Edited 7/9/2025 by Joshua Zhang, refactor chaining operations to use this.calculate()

// Used for testing environment, loads Calculator for testing purposes.
if (typeof module !== 'undefined' && typeof require !== 'undefined') {
    Calculator = require('./calculatorTest.js');
}

/**
 * Created 7/6/2025 by Joshua Zhang
 * Edited 7/6/2025 by Linus Xiong - change to prototype
 * Edited 7/6/2025 by Joshua Zhang - add the case for operator input after equal
 * 
 * Handle operator button clicks and performs calculations for chained operations
 * 
 * @modifies accumulator, operationComplete, currentValue, operator, waitingForOperand
 * @ensures operator is stored and second calculations are performed
 */
Calculator.prototype.handleOperator = function(nextOperator) {
    var inputValue = parseFloat(this.currentValue);
    
    // Case 1: User hit equals and then an operator
    // Use the result as the first number for the new operation
    if (this.operationComplete) {
        this.accumulator = inputValue;
        this.operationComplete = false;
    } 
    // Case 2: First time using an operator
    // Store the current display value as the first number
    else if (this.accumulator === 0) {
        this.accumulator = inputValue;
    } 
    // Case 3: Chaining operations
    // Execute the second operation
    else if (this.operator) {
        this.calculate();
    }
    
    this.waitingForOperand = true;
    this.operator = nextOperator;
    this.updateClearButtonText();
};


// Created 07/06/2025 By Linus Xiong
Calculator.prototype.operatorFunctions = {
    'add': function(a, b) { return a + b; },
    'subtract': function(a, b) { return a - b; },
    'multiply': function(a, b) { return a * b; },
    'divide': function(a, b) { 
        if (b === 0) throw new Error('Division by zero');
        return a / b; 
    }
};

/**
 * Created 7/6/2025 by Joshua Zhang
 * 
 * Initializes event listeners for binary operator buttons
 * 
 * @modifies DOM event listeners for operator buttons
 * @ensures operator buttons trigger handleOperator function when clicked
 */
function initializeOperatorButtons() {
    //multiple selection for operator button
    var operatorButtons = document.querySelectorAll('.operator-button');
    operatorButtons.forEach(function(button) {
        button.addEventListener('click', function() {
            calculator.handleOperator(button.getAttribute('name'));
        });
    });
}