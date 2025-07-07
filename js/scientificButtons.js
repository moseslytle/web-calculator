// Created 7/7/2025 by Joshua, initial implement the scientific buttons including square and square root

// Created 07/07/2025 By Joshua
// Square function
Calculator.prototype.square = function() {
    var currentNumber = parseFloat(this.currentValue);
    var result = currentNumber * currentNumber;
    this.currentValue = String(result);
    this.operationComplete = true;
    this.updateDisplay();
};

// Created 07/07/2025 By Joshua
// Edited 07/07/2025 By Joshua, fix decimal bug for non-perfect squares
// Square root function
Calculator.prototype.squareRoot = function () {
  const n = Number(this.currentValue);
  if (isNaN(n) || n < 0) {
    this.currentValue = 'Error';
  } else {
    const root = Math.sqrt(n);
    const intLen = Math.trunc(root).toString().length;
    const displayWidth = 10;
    const decPlaces = Math.max(0, displayWidth - intLen - 1); // minus 1 for the dot
    this.currentValue = root
      .toFixed(decPlaces)
      .replace(/\.?0+$/, '');   // replace trailing zeros and dot
  }
  this.operationComplete = true;
  this.updateDisplay();
};

// Event listener for scientific buttons
function initializeScientificButtons() {
    // Square root button
    var squareRootButton = document.querySelector('[name="square-root"]');
    if (squareRootButton) {
        squareRootButton.addEventListener('click', function() {
            calculator.squareRoot();
        });
    }
    
    // Square button
    var powerButton = document.querySelector('[name="power"]');
    if (powerButton) {
        powerButton.addEventListener('click', function() {
            calculator.square();
        });
    }
}