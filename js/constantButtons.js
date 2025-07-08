// Created 7/8/2025 by Moses Lytle - Mathematical constants for calculator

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
};

/**
 * Created by Moses Lytle 7/8/2025
 * 
 * Initializes event listeners for mathematical constant buttons.
 * 
 * @modifies DOM event listeners for π and e buttons
 * @ensures Constant buttons trigger their respective functions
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
}
