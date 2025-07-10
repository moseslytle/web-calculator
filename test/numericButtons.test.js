// Created 07/10/2025 by Joshua Zhang

const Calculator = require('../js/calculatorTest.js');
require('../js/numericButtons.js');

describe('Calculator Numeric Button Tests', () => {
    let calculator;

    beforeEach(() => {
        calculator = new Calculator();
        calculator.currentValue = '0';
        calculator.waitingForOperand = false;
        calculator.operationComplete = false;

        calculator.updateDisplay = jest.fn();
        calculator.updateClearButtonText = jest.fn();
    });

    test('inputNumber replaces 0 with new digit', () => {
        calculator.inputNumber(5);

        expect(calculator.currentValue).toBe('5');
        expect(calculator.updateDisplay).toHaveBeenCalled();
    });

    test('inputNumber appends digit to existing number', () => {
        calculator.currentValue = '12';

        calculator.inputNumber(3);

        expect(calculator.currentValue).toBe('123');
        expect(calculator.updateDisplay).toHaveBeenCalled();
    });

    test('inputNumber resets after operation complete', () => {
        calculator.currentValue = '100';
        calculator.operationComplete = true;

        calculator.inputNumber(7);

        expect(calculator.currentValue).toBe('7');
        expect(calculator.operationComplete).toBe(false);
    });

    test('inputNumber starts new number when waiting for operand', () => {
        calculator.currentValue = '50';
        calculator.waitingForOperand = true;

        calculator.inputNumber(2);

        expect(calculator.currentValue).toBe('2');
        expect(calculator.waitingForOperand).toBe(false);
    });

    test('inputDecimal adds decimal point to integer', () => {
        calculator.currentValue = '5';

        calculator.inputDecimal();

        expect(calculator.currentValue).toBe('5.');
        expect(calculator.updateDisplay).toHaveBeenCalled();
    });

    test('inputDecimal does nothing if decimal already exists', () => {
        calculator.currentValue = '5.5';

        calculator.inputDecimal();

        expect(calculator.currentValue).toBe('5.5');
        expect(calculator.updateDisplay).toHaveBeenCalled();
    });

    test('inputDecimal starts new decimal number when waiting for operand', () => {
        calculator.waitingForOperand = true;

        calculator.inputDecimal();

        expect(calculator.currentValue).toBe('0.');
        expect(calculator.waitingForOperand).toBe(false);
    });
});