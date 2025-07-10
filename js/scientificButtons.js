// Created 7/7/2025 by Joshua, initial implement the scientific buttons including square and square root
// Edited 7/8/2025 by Paulina, implemented sine and cosine buttons
// Edited 7/9/2025 by Joshua, add updateClearButtonText
// Edited 7/9/2025 by Paulina, implemented tangent button
// Edited 7/9/2025 By Linus, implemented tanh

// Used for testing environment, loads Calculator for testing purposes.
if (typeof module !== 'undefined' && typeof require !== 'undefined') {
    Calculator = require('./calculatorTest.js');
}

/**
 * Created 7/7/2025 by Joshua Zhang
 * 
 * Computes the square of the current value and updates the displayed value
 * 
 * @modifies currentValue to square of currentValue
 * @modifies operationComplete to true
 * 
 * @ensures currentValue is square of currentValue
 */
Calculator.prototype.square = function() {
    var currentNumber = parseFloat(this.currentValue);
    var result = currentNumber * currentNumber;
    this.currentValue = String(result);
    this.operationComplete = true;
    this.updateDisplay();
    this.updateClearButtonText();
};

/**
 * Created 7/7/2025 by Joshua Zhang
 * Edited 07/07/2025 by Joshua Zhang, fix decimal bug for non-perfect squares
 * 
 * Computes the square root of the current value and updates the displayed value
 * 
 * @modifies currentValue to square root of currentValue
 * @modifies operationComplete to true
 * 
 * @ensures currentValue is square root of currentValue or set to Error
 */
Calculator.prototype.squareRoot = function () {
  const n = Number(this.currentValue);
  if (isNaN(n) || n < 0) {
    this.currentValue = 'Error';
  } else {
    const root = Math.sqrt(n);
    const intLen = Math.trunc(root).toString().length;
    const displayWidth = 18;
    const decPlaces = Math.max(0, displayWidth - intLen - 1); // minus 1 for the dot
    this.currentValue = root
      .toFixed(decPlaces)
      .replace(/\.?0+$/, '');   // replace trailing zeros and dot
  }
  this.operationComplete = true;
  this.updateDisplay();
  this.updateClearButtonText();
};

/**
 * Created 07/08/2025 by Paulina Salazar
 * 
 * Computes the sine of the current value and updates that value to the display
 * 
 * @modifies currentValue with the computation of sine
 * @modifies operationComplete to true 
 * 
 * @ensures currentValue has the correct sin(currentValue)
 */
Calculator.prototype.sin = function () {
    const n = Number(this.currentValue);
    if (isNaN(n)) {
        this.currentValue = 'Error';
    } else {
        // Convert degrees to radians
        const radians = n * Math.PI / 180;
        const result = Math.sin(radians);
        this.currentValue = result.toString();
    }
    this.operationComplete = true;
    this.updateDisplay();
    this.updateClearButtonText();
};

/**
 * Created 07/08/2025 by Paulina Salazar
 * 
 * Computes the cosine of the current value and updates that value to the display
 * 
 * @modifies currentValue with the computation of cosine
 * @modifies operationComplete to true 
 * 
 * @ensures currentValue has the correct cos(currentValue)
 */
Calculator.prototype.cos = function () {
    const n = Number(this.currentValue);
    if (isNaN(n)) {
        this.currentValue = 'Error';
    } else {
        // Convert degrees to radians
        const radians = n * Math.PI / 180;
        const result = Math.cos(radians);
        this.currentValue = result.toString();
    }
    this.operationComplete = true;
    this.updateDisplay();
    this.updateClearButtonText();
};

/**
 * Created 07/09/2025 by Paulina Salazar
 * 
 * Computes the tangent of the current value and updates that value to the display
 * 
 * @modifies currentValue with the computation of tangent
 * @modifies operationComplete to true 
 * 
 * @ensures currentValue has the correct tan(currentValue)
 */
Calculator.prototype.tan = function () {
    const n = Number(this.currentValue);
    if (isNaN(n)) {
        this.currentValue = 'Error';
    } else {
        // Convert degrees to radians
        const radians = n * Math.PI / 180;
        const result = Math.tan(radians);
        this.currentValue = result.toString();
    }

    this.operationComplete = true;
    this.updateDisplay();
    this.updateClearButtonText();
};

/**
 * Created 07/09/2025 by Linus Xiong
 * 
 * Computes the hyperbolic tangent of the current value and updates the displayed value
 * 
 * @modifies currentValue with the computation of hyperbolic tangent
 * @modifies operationComplete to true
 * 
 * @ensures currentValue has the correct tanh(currentValue)
 */
Calculator.prototype.tanh = function () {
    const n = Number(this.currentValue);
    if (isNaN(n)) {
        this.currentValue = 'Error';
    } else {
        const result = Math.tanh(n);
        this.currentValue = result.toFixed(8).replace(/\.?0+$/, '');
    }
    this.operationComplete = true;
    this.updateDisplay();
    this.updateClearButtonText();
};

/**
 * Created 07/07/2025 by Joshua Zhang
 * Edited 07/08/2025 by Paulina Salazar - added sine and cosine event listeners
 * Edited 07/09/2025 By Linus - added tanh event listeners
 * Edited 07/09/2025 by Paulina Salazar - added tangent event listeners
 * 
 * Initializes event listeners for the scientific calculator buttons (squared, square root, sine, and cosine)
 * 
 * @modifies DOM event listeners for squared, square root, sine, and cosine buttons
 * @ensures Scientific buttons trigger their respective functions
 */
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

    // Sine button
    var sinButton = document.querySelector('[name="sin"]');
    if (sinButton) {
        sinButton.addEventListener('click', function () {
            calculator.sin();
        });
    }

    // Cosine button
    var cosButton = document.querySelector('[name="cos"]');
    if (cosButton) {
        cosButton.addEventListener('click', function () {
            calculator.cos();
        });
    }

    // mode button
    var modeButton = document.querySelector('[name="mode"]');
    if (modeButton) {
        modeButton.addEventListener('click', function () {
            calculator.toggleScientificMode();
        });
    }

    // Tangent button
    var tanButton = document.querySelector('[name="tan"]');
    if (tanButton) {
        tanButton.addEventListener('click', function () {
            calculator.tan();
        });
    }

    // Hyperbolic tangent button
    var tanhButton = document.querySelector('[name="tanh"]');
    if (tanhButton) {
        tanhButton.addEventListener('click', function () {
            calculator.tanh();
        });
    }
}