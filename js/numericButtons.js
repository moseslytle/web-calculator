// Created 7/6/2025 bu Joshua, initial implement the numeric button and the listener

// Created 07/06/2025 By Joshua
// Edited 07/06/2025 By Linus Xiong, change to prototype
// Edited 7/6/2025 by Joshua, add the case for number input after euqal
// handle input number
Calculator.prototype.inputNumber = function(number) {
    if (this.operationComplete) {
        this.currentValue = String(number);
        this.accumulator = 0;
        this.operationComplete = false;
        this.waitingForOperand = false;
    } else if (this.waitingForOperand) {
        this.currentValue = String(number);
        this.waitingForOperand = false;
    } else {
        this.currentValue = this.currentValue === '0' ? String(number) : this.currentValue + number;
    }
    this.updateDisplay();
};

// Created 07/06/2025 By Joshua
// Edited 07/06/2025 By Linus Xiong, change to prototype
// handle decimal input number
Calculator.prototype.inputDecimal = function() {
    if (this.operationComplete) {
        this.currentValue = '0.';
        this.accumulator = 0;
        this.operationComplete = false;
        this.waitingForOperand = false;
    } else if (this.waitingForOperand) {
        this.currentValue = '0.';
        this.waitingForOperand = false;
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