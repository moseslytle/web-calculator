// Created 7/7/2025 by Joshua, initial implement the plus-minus button and the listener

// Created 7/7/2025 By Joshua
// Plus and minus toggle
Calculator.prototype.togglePlusMinus = function() {
    if (this.currentValue !== '0') {
        if (this.currentValue.charAt(0) === '-') {
            this.currentValue = this.currentValue.substring(1);
        } else {
            this.currentValue = '-' + this.currentValue;
        }
        this.updateDisplay();
    }
};

// Event listener for plus and minus button (one)
function initializePlusMinusButton() {
    var plusMinusButton = document.querySelector('[name="plus-minus"]');
    if (plusMinusButton) {
        plusMinusButton.addEventListener('click', function() {
            calculator.togglePlusMinus();
        });
    }
}