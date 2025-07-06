// Created 07/05/2025 by Paulina Salazar
// Edited 07/06/2025 by Paulina Salazar - added other variables.

/**
 * Initializes the calculator state.
 */
function Calculator() {
    this.memoryValue = 0;
    this.displayValue = "0";
    this.accumulator = 0;
    this.waitingForOperand = false;
    this.operator = null;
}

const calculator = new Calculator();