// Created 07/09/2025 by Joshua Zhang

const Calculator = require('../js/calculatorTest.js');
require('../js/scientificButtons.js');

describe('Calculator Scientific Button Tests', () => {
    let calculator;

    beforeEach(() => {
        calculator = new Calculator();
        calculator.currentValue = '0';
        calculator.operationComplete = false;
        calculator.waitingForOperand = false;

        calculator.updateDisplay = jest.fn();
        calculator.updateClearButtonText = jest.fn();
    });

    test('square calculates correctly', () => {
        calculator.currentValue = '5';

        calculator.square();

        expect(calculator.currentValue).toBe('25');
        expect(calculator.operationComplete).toBe(true);
        expect(calculator.updateDisplay).toHaveBeenCalled();
    });

    test('square handles negative numbers', () => {
        calculator.currentValue = '-3';

        calculator.square();

        expect(calculator.currentValue).toBe('9');
        expect(calculator.operationComplete).toBe(true);
    });

    test('squareRoot calculates correctly', () => {
        calculator.currentValue = '16';

        calculator.squareRoot();

        expect(calculator.currentValue).toBe('4');
        expect(calculator.operationComplete).toBe(true);
        expect(calculator.updateDisplay).toHaveBeenCalled();
    });

    test('squareRoot handles negative numbers with Error', () => {
        calculator.currentValue = '-4';

        calculator.squareRoot();

        expect(calculator.currentValue).toBe('Error');
        expect(calculator.operationComplete).toBe(true);
    });

    test('sin calculates sine in degrees', () => {
        calculator.currentValue = '90';

        calculator.sin();

        expect(calculator.currentValue).toBe('1');
        expect(calculator.operationComplete).toBe(true);
        expect(calculator.updateDisplay).toHaveBeenCalled();
    });

    test('cos calculates cosine in degrees', () => {
        calculator.currentValue = '0';

        calculator.cos();

        expect(calculator.currentValue).toBe('1');
        expect(calculator.operationComplete).toBe(true);
    });

    test('cos calculates cosine of 90 degrees', () => {
        calculator.currentValue = '90';

        calculator.cos();

        expect(parseFloat(calculator.currentValue)).toBeCloseTo(0, 5);
        expect(calculator.operationComplete).toBe(true);
    });
});