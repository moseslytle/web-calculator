// Created 7/6/2025 bu Joshua, initial implement the equal button and the listener
// Edited 07/06/2025 By Linus Xiong, Remove the switch statement from performCalculation and replace it with a function mapping table

// Created 07/06/2025 By Joshua
// Edited 07/06/2025 By Linus Xiong, change to prototype
// operate calculate
Calculator.prototype.calculate = function() {
    if (this.operator && !this.waitingForOperand) {
        var operatorFunc = this.operatorFunctions[this.operator];
        var result = operatorFunc(this.accumulator, parseFloat(this.currentValue));
        this.currentValue = String(result);
        this.accumulator = result;
        this.operator = null;
        this.waitingForOperand = true;
        this.operationComplete = true;
        this.updateDisplay();
    }
};

// Event listener for equal button
function initializeEqualButton() {
    var equalsButton = document.querySelector('[name="equals"]');
    if (equalsButton) {
        equalsButton.addEventListener('click', function() {calculator.calculate();});
    }
}

// Created 07/06/2025 by Linus Xiong
// Edited 7/6/2025 by Joshua, add a flag to track if the calc is complete
// Edited 7/7/2025 by Paulina, added memoryValue.
// Constructor Creation
function Calculator() {
    this.currentValue = '0';
    this.memoryValue = 0;
    this.accumulator = 0;
    this.operator = null;
    this.waitingForOperand = false;
    this.memory = 0;
    this.operationComplete = false;
}

// Created 07/06/2025 By Linus Xiong
// update current value to display
Calculator.prototype.updateDisplay = function() {
    document.getElementsByName('display')[0].textContent = this.currentValue;
};

var calculator = new Calculator();