// Created 07/10/2025 by Joshua Zhang

const Calculator = require('../js/calculatorTest.js');
const clearFunctions = require('../js/clearButton.js');


describe('Calculator Clear Button Tests', () => {
    let calculator;

    beforeEach(() => {
        calculator = new Calculator();
        calculator.currentValue = '0';
        calculator.accumulator = 0;
        calculator.operator = null;
        calculator.waitingForOperand = false;
        calculator.operationComplete = false;

        calculator.updateDisplay = jest.fn();
        calculator.updateClearButtonText = jest.fn();
    });

    test('clear function resets calculator to initial state', () => {
        calculator.currentValue = '123';
        calculator.accumulator = 456;
        calculator.operator = 'add';
        calculator.waitingForOperand = true;

        calculator.clear();

        expect(calculator.currentValue).toBe('0');
        expect(calculator.accumulator).toBe(0);
        expect(calculator.operator).toBe(null);
        expect(calculator.waitingForOperand).toBe(false);
        expect(calculator.updateDisplay).toHaveBeenCalled();
    });

    test('backspace removes last digit from number', () => {
        calculator.currentValue = '123';

        calculator.backspace();

        expect(calculator.currentValue).toBe('12');
        expect(calculator.updateDisplay).toHaveBeenCalled();
    });

    test('backspace on single digit returns 0', () => {
        calculator.currentValue = '5';

        calculator.backspace();

        expect(calculator.currentValue).toBe('0');
        expect(calculator.updateDisplay).toHaveBeenCalled();
    });
});