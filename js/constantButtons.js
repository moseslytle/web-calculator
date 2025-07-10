// Created 7/8/2025 by Moses Lytle - Mathematical constants for calculator
// Edited 7/8/2025 by Moses Lytle - Added mathematical constants π and e
// Edited 7/8/2025 by Moses Lytle - Added mathematical functions abs ln factorial reciprocal
// Edited 7/9/2025 by Joshua, add updateClearButtonText
// Edited 7/9/2025 by Moses Lytle - Added jest test support
// Edited 07/09/2025 by Moses Lytle - Changed calculator constructor to use calculatorTest.js


// Used for testing environment, loads Calculator for testing purposes.
if (typeof module !== 'undefined' && typeof require !== 'undefined') {
    Calculator = require('./calculatorTest.js');
}

/**
 * Created by Moses Lytle 7/8/2025
 * 
 * Inserts the value of π (pi) into the calculator display.
 * 
 * @modifies currentValue with the value of π
 * @ensures Calculator displays π
 */
Calculator.prototype.insertPi = function () {
    this.currentValue = Math.PI.toString().substring(0, 10);
    this.operationComplete = true;
    this.waitingForOperand = false;
    this.updateDisplay();
    this.updateClearButtonText();
};

/**
 * Created by Moses Lytle 7/8/2025
 * 
 * Inserts the value of e (Euler's) into the calculator display.
 * 
 * @modifies currentValue with the value of e
 * @ensures Calculator displays e
 */
Calculator.prototype.insertE = function () {
    this.currentValue = Math.E.toString().substring(0, 10);
    this.operationComplete = true;
    this.waitingForOperand = false;
    this.updateDisplay();
    this.updateClearButtonText();
};

/**
 * Created by Moses Lytle 7/8/2025
 * 
 * Initializes event listeners for mathematical constant buttons.
 * 
 * @modifies DOM event listeners for π and e buttons
 * @ensures Constant buttons trigger their functions
 */
function initializeConstantButtons() {
    // Pi button
    var piButton = document.querySelector('[name="pi"]');
    if (piButton) {
        piButton.addEventListener('click', function () {
            calculator.insertPi();
        });
    }

    // E button
    var eButton = document.querySelector('[name="e"]');
    if (eButton) {
        eButton.addEventListener('click', function () {
            calculator.insertE();
        });
    }

    // Reciprocal button
    var reciprocalButton = document.querySelector('[name="reciprocal"]');
    if (reciprocalButton) {
        reciprocalButton.addEventListener('click', function () {
            calculator.reciprocal();
        });
    }

    // Absolute value button
    var absButton = document.querySelector('[name="abs"]');
    if (absButton) {
        absButton.addEventListener('click', function () {
            calculator.absoluteValue();
        });
    }

    // Natural log button
    var lnButton = document.querySelector('[name="ln"]');
    if (lnButton) {
        lnButton.addEventListener('click', function () {
            calculator.naturalLog();
        });
    }

    // Factorial button
    var factorialButton = document.querySelector('[name="factorial"]');
    if (factorialButton) {
        factorialButton.addEventListener('click', function () {
            calculator.factorial();
        });
    }
};

/**
 * Created by Moses Lytle 7/8/2025
 * 
 * Calculates the reciprocal (1/x) of the current value.
 * 
 * @modifies currentValue with the reciprocal of the current value
 * @ensures Calculator displays 1/x result or Error for invalid input
 */
Calculator.prototype.reciprocal = function () {
    var currentNumber = parseFloat(this.currentValue);

    if (isNaN(currentNumber) || currentNumber === 0) {
        this.currentValue = 'Error';
    } else {
        this.currentValue = String(1 / currentNumber);
    }

    this.operationComplete = true;
    this.waitingForOperand = false;
    this.updateDisplay();
    this.updateClearButtonText();
};

/**
 * Created by Moses Lytle 7/8/2025
 * 
 * Calculates the absolute value (|x|) of the current value.
 * 
 * @modifies currentValue with the absolute value of the current value
 * @ensures Calculator displays |x| result or Error for invalid input
 */
Calculator.prototype.absoluteValue = function () {
    var currentNumber = parseFloat(this.currentValue);

    if (isNaN(currentNumber)) {
        this.currentValue = 'Error';
    } else {
        this.currentValue = String(Math.abs(currentNumber));
    }

    this.operationComplete = true;
    this.waitingForOperand = false;
    this.updateDisplay();
    this.updateClearButtonText();
};

/**
 * Created by Moses Lytle 7/8/2025
 * 
 * Calculates the natural logarithm (ln) of the current value.
 * 
 * @modifies currentValue with the natural logarithm of the current value
 * @ensures calculator displays ln(x) result or Error for invalid input
 */
Calculator.prototype.naturalLog = function () {
    var currentNumber = parseFloat(this.currentValue);

    if (isNaN(currentNumber) || currentNumber <= 0) {
        this.currentValue = 'Error';
    } else {
        this.currentValue = String(Math.log(currentNumber));
    }

    this.operationComplete = true;
    this.waitingForOperand = false;
    this.updateDisplay();
    this.updateClearButtonText();
};

/**
 * Created by Moses Lytle 7/8/2025
 * 
 * Calculates the factorial (n!) of the current value.
 * 
 * @modifies currentValue with the factorial of the current value
 * @ensures Calculator displays n! result or Error for invalid input
 */
Calculator.prototype.factorial = function () {
    var currentNumber = parseFloat(this.currentValue);

    if (isNaN(currentNumber) || currentNumber < 0 || currentNumber !== Math.floor(currentNumber)) {
        this.currentValue = 'Error';
    } else if (currentNumber > 170) {
        this.currentValue = 'Infinity'; // Factorial gets too large; maybe change this in the future
    } else {
        var result = 1;
        for (var i = 1; i <= currentNumber; i++) {
            result *= i;
        }
        this.currentValue = String(result);
    }

    this.operationComplete = true;
    this.waitingForOperand = false;
    this.updateDisplay();
    this.updateClearButtonText();
};
