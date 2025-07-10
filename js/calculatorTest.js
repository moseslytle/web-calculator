// Created 07/09/2025 by Moses Lytle - Calculator constructor for testing purposes only

/**
 * Calculator constructor for testing
 * @constructor
 */
function Calculator() {
    this.currentValue = '0';
    this.memoryValue = 0;
    this.accumulator = 0;
    this.operator = null;
    this.waitingForOperand = false;
    this.operationComplete = false;
    this.scientificMode = false;
}

module.exports = Calculator;
