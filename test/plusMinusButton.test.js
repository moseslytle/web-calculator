// Created 07/10/2025 by Joshua Zhang

const Calculator = require('../js/calculatorTest.js');
require('../js/plusMinusButton.js');

describe('Calculator Plus/Minus Button Tests', () => {
    let calculator;

    beforeEach(() => {
        calculator = new Calculator();
        calculator.currentValue = '0';

        calculator.updateDisplay = jest.fn();
        calculator.updateClearButtonText = jest.fn();
    });

    test('togglePlusMinus converts positive to negative', () => {
        calculator.currentValue = '5';

        calculator.togglePlusMinus();

        expect(calculator.currentValue).toBe('-5');
        expect(calculator.updateDisplay).toHaveBeenCalled();
        expect(calculator.updateClearButtonText).toHaveBeenCalled();
    });

    test('togglePlusMinus converts negative to positive', () => {
        calculator.currentValue = '-8';

        calculator.togglePlusMinus();

        expect(calculator.currentValue).toBe('8');
        expect(calculator.updateDisplay).toHaveBeenCalled();
    });

    test('togglePlusMinus does nothing with zero', () => {
        calculator.currentValue = '0';

        calculator.togglePlusMinus();

        expect(calculator.currentValue).toBe('0');
        expect(calculator.updateDisplay).toHaveBeenCalled();
    });

    test('togglePlusMinus works with decimal numbers', () => {
        calculator.currentValue = '3.14';

        calculator.togglePlusMinus();

        expect(calculator.currentValue).toBe('-3.14');
        expect(calculator.updateDisplay).toHaveBeenCalled();
    });

    test('togglePlusMinus converts negative decimal to positive', () => {
        calculator.currentValue = '-2.5';

        calculator.togglePlusMinus();

        expect(calculator.currentValue).toBe('2.5');
        expect(calculator.updateDisplay).toHaveBeenCalled();
    });
});