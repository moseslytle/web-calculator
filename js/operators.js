// Created 7/6/2025 by Joshua, initial implement the basic operator functionality
// Edited 07/06/2025 by Linus Xiong, remove the switch statement from performCalculation and replace it with a function mapping table.
// Edited 7/6/2025 by Joshua, add the clear function
// Created 07/06/2025 By Joshua
// Edited 07/06/2025 By Linus Xiong, change to prototype
// Edited 7/6/2025 by Joshua, add the case for operator input after euqal
// Handles all operations
Calculator.prototype.handleOperator = function(nextOperator) {
    var inputValue = parseFloat(this.currentValue);
    
    if (this.operationComplete) {
        this.accumulator = inputValue;
        this.operationComplete = false;
    } else if (this.accumulator === 0) {
        this.accumulator = inputValue;
    } else if (this.operator) {
        var operatorFunc = this.operatorFunctions[this.operator];
        var result = operatorFunc(this.accumulator, inputValue);
        this.currentValue = String(result);
        this.accumulator = result;
        this.updateDisplay();
    }
    
    this.waitingForOperand = true;
    this.operator = nextOperator;
};

// Calculator.performCalculation = function() {
//     var inputValue = parseFloat(this.currentValue);
//     var result = this.accumulator;

//     switch (this.operator) {
//     case 'add':
//         result = this.accumulator + inputValue;
//         break;
//     case 'subtract':
//         result = this.accumulator - inputValue;
//         break;
//     case 'multiply':
//         result = this.accumulator * inputValue;
//         break;
//     case 'divide':
//         result = this.accumulator / inputValue;
//         break;
//     default:
//         result = inputValue;
//     }

//     return result;
// };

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