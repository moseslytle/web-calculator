// Created 7/6/2025 bu Joshua, initial implement the basic operator functionality
Calculator.handleOperator = function(nextOperator) {
    var inputValue = parseFloat(this.currentValue);
    
    if (this.accumulator === 0) {
        this.accumulator = inputValue;
    } else if (this.operator) {
        var result = this.performCalculation();
        this.currentValue = String(result);
        this.accumulator = result;
        this.updateDisplay();
    }
    
    this.waitingForOperand = true;
    this.operator = nextOperator;
};

Calculator.performCalculation = function() {
    var inputValue = parseFloat(this.currentValue);
    var result = this.accumulator;

    switch (this.operator) {
    case 'add':
        result = this.accumulator + inputValue;
        break;
    case 'subtract':
        result = this.accumulator - inputValue;
        break;
    case 'multiply':
        result = this.accumulator * inputValue;
        break;
    case 'divide':
        result = this.accumulator / inputValue;
        break;
    default:
        result = inputValue;
    }

    return result;
};

// Event listeners for operator buttons
function initializeOperatorButtons() {
    //multiple selection for operator button
    var operatorButtons = document.querySelectorAll('.operator-button');
    operatorButtons.forEach(function(button) {
        button.addEventListener('click', function() {
            Calculator.handleOperator(button.getAttribute('name'));
        });
    });
}