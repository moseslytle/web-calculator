// Created 7/6/2025 bu Joshua, initial implement the numeric button and the listener
Calculator.inputNumber = function(number) {
    if (this.waitingForOperand) {
        this.currentValue = String(number);
        this.waitingForOperand = false;
    } else {
        this.currentValue = this.currentValue === '0' ? String(number) : this.currentValue + number;
    }
    this.updateDisplay();
};

Calculator.inputDecimal = function() {
    //start a decimal number with 0.
    if (this.waitingForOperand) {
        this.currentValue = '0.';
        this.waitingForOperand = false;
    // check if there is already a decimal
    } else if (this.currentValue.indexOf('.') === -1) {
        this.currentValue += '.';
    }
    this.updateDisplay();
};

// Event listeners for numeric buttons
function initializeNumericButtons() {
    //multiple selection for number button
    var numberButtons = document.querySelectorAll('.number-button');
    numberButtons.forEach(function(button) {
        button.addEventListener('click', function() {calculator.inputNumber(button.getAttribute('name'));});
    });
    
    var decimalButton = document.querySelector('[name="decimal"]');
    if (decimalButton) {
        decimalButton.addEventListener('click', function() {calculator.inputDecimal();});
    }
}