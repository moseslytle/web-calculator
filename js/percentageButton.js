// Created 07/08/2025 by Paulina Salazar

/**
 * Created 07/08/2025 by Paulina Salazar
 * Edited 7/9/2025 by Joshua, add updateClearButtonText call
 * 
 * Convert's user's input into a percentage
 * 
 * @modifies currentValue
 * @ensures currentValue is replaced by percentage equivalent
 */
Calculator.prototype.percentage = function() {
  const newValue = parseFloat(this.currentValue);

  if (isNaN(newValue)) {
    this.currentValue = 'Error'
  } else {
    this.currentValue = String(newValue/100);
  }
  this.updateDisplay();
  this.waitingForOperand = true;
  this.updateClearButtonText();
};

/**
 * Created 07/08/2025 by Paulina Salazar
 * 
 * Inititalizes button that triggers percentage function
 * 
 * @modifies currentValue if button is pressed
 * @ensures when percentage button is clicked, percentage function is activated
 */
function initializePercentageButton() {
    var percentageButton = document.querySelector('[name="percent"]');
    if (percentageButton) {
        percentageButton.addEventListener('click', function() {
            calculator.percentage();
        });
    }
}