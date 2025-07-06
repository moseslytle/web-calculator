// Created 7/6/2025 bu Joshua, initial implement the equal button and the listener
Calculator.calculate = function() {
    if (this.operator && !this.waitingForOperand) {
        var result = this.performCalculation();
        this.currentValue = String(result);
        this.accumulator = result;
        this.operator = null;
        this.waitingForOperand = true;
        this.updateDisplay();
    }
};

// Event listener for equal button
function initializeEqualButton() {
    var equalsButton = document.querySelector('[name="equals"]');
    if (equalsButton) {
        equalsButton.addEventListener('click', function() {Calculator.calculate();});
    }
}