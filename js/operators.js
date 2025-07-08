// Created 7/6/2025 by Joshua, initial implement the basic operator functionality
// Edited 07/06/2025 by Linus Xiong, remove the switch statement from performCalculation and replace it with a function mapping table.
// Edited 7/6/2025 by Joshua, add the clear function

// Created 07/06/2025 By Joshua
// Edited 07/06/2025 By Linus Xiong, change to prototype
// Edited 7/6/2025 by Joshua, add the case for operator input after euqal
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
        var operatorFunc = this.operatorFunctions[this.operator];
        var result = operatorFunc(this.accumulator, inputValue);
        this.currentValue = String(result);
        this.accumulator = result;
        this.updateDisplay();
    }
    
    this.waitingForOperand = true;
    this.operator = nextOperator;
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

// Event listeners for operator buttons
function initializeOperatorButtons() {
    //multiple selection for operator button
    var operatorButtons = document.querySelectorAll('.operator-button');
    operatorButtons.forEach(function(button) {
        button.addEventListener('click', function() {
            calculator.handleOperator(button.getAttribute('name'));
        });
    });
}