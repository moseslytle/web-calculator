// Created 7/6/2025 by Joshua, implement AC button functionality
// Edited 7/6/2025 by Joshua, add the clear function flag

// Clear all calculator state and display
Calculator.prototype.clear = function() {
    this.currentValue = '0';
    this.accumulator = 0;
    this.operator = null;
    this.waitingForOperand = false;
    this.operationComplete = false;
    this.updateDisplay();
};

// Event listener for AC button
function initializeClearButton() {
    var clearButton = document.querySelector('[name="clear"]');
    if (clearButton) {
        clearButton.addEventListener('click', function() {
            calculator.clear();
        });
    }
}