// Created 07/09/2025 by Joshua Zhang

const Calculator = require('../js/calculatorTest.js');
require('../js/equalsButton.js');
require('../js/operators.js');

describe('Calculator Equals Button Tests', () => {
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

    test('calculate performs addition correctly', () => {
        calculator.accumulator = 5;
        calculator.currentValue = '3';
        calculator.operator = 'add';

        calculator.calculate();

        expect(calculator.currentValue).toBe('8');
        expect(calculator.operationComplete).toBe(true);
        expect(calculator.updateDisplay).toHaveBeenCalled();
    });

    test('calculate performs subtraction correctly', () => {
        calculator.accumulator = 10;
        calculator.currentValue = '4';
        calculator.operator = 'subtract';

        calculator.calculate();

        expect(calculator.currentValue).toBe('6');
        expect(calculator.operationComplete).toBe(true);
    });

    test('calculate performs multiplication correctly', () => {
        calculator.accumulator = 3;
        calculator.currentValue = '4';
        calculator.operator = 'multiply';

        calculator.calculate();

        expect(calculator.currentValue).toBe('12');
        expect(calculator.operationComplete).toBe(true);
    });

    test('calculate performs division correctly', () => {
        calculator.accumulator = 12;
        calculator.currentValue = '3';
        calculator.operator = 'divide';

        calculator.calculate();

        expect(calculator.currentValue).toBe('4');
        expect(calculator.operationComplete).toBe(true);
    });

    test('calculate handles division by zero', () => {
        calculator.accumulator = 10;
        calculator.currentValue = '0';
        calculator.operator = 'divide';

        expect(() => calculator.calculate()).toThrow('Division by zero');
    });

    test('calculate does nothing when no operator is set', () => {
        calculator.currentValue = '5';

        calculator.calculate();

        expect(calculator.currentValue).toBe('5');
        expect(calculator.updateDisplay).not.toHaveBeenCalled();
    });
});