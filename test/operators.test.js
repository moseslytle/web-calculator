// Created 07/10/2025 by Joshua Zhang

const Calculator = require('../js/calculator.js');

describe('Calculator Operator Tests', () => {
    let calculator;

    beforeEach(() => {
        calculator = new Calculator();
        calculator.currentValue = '0';
        calculator.accumulator = 0;
        calculator.currentOperator = null;
        calculator.waitingForOperand = false;
        calculator.operationComplete = false;

        calculator.updateDisplay = jest.fn();
        calculator.updateClearButtonText = jest.fn();
        calculator.calculate = jest.fn();
    });

    test('handleOperator sets first operator correctly', () => {
        calculator.currentValue = '5';

        calculator.handleOperator('add');

        expect(calculator.accumulator).toBe(5);
        expect(calculator.currentOperator).toBe('add');
        expect(calculator.waitingForOperand).toBe(true);
    });

    test('handleOperator chains operations correctly', () => {
        calculator.accumulator = 10;
        calculator.currentValue = '5';
        calculator.currentOperator = 'add';

        calculator.handleOperator('multiply');

        expect(calculator.calculate).toHaveBeenCalled();
        expect(calculator.currentOperator).toBe('multiply');
        expect(calculator.waitingForOperand).toBe(true);
    });

    test('handleOperator updates operator after equals', () => {
        calculator.currentValue = '15';
        calculator.operationComplete = true;

        calculator.handleOperator('subtract');

        expect(calculator.accumulator).toBe(15);
        expect(calculator.currentOperator).toBe('subtract');
        expect(calculator.operationComplete).toBe(false);
    });

    test('operatorFunctions.add performs addition', () => {
        const result = calculator.operatorFunctions.add(5, 3);
        expect(result).toBe(8);
    });

    test('operatorFunctions.subtract performs subtraction', () => {
        const result = calculator.operatorFunctions.subtract(10, 4);
        expect(result).toBe(6);
    });

    test('operatorFunctions.multiply performs multiplication', () => {
        const result = calculator.operatorFunctions.multiply(3, 7);
        expect(result).toBe(21);
    });

    test('operatorFunctions.divide performs division', () => {
        const result = calculator.operatorFunctions.divide(20, 4);
        expect(result).toBe(5);
    });

    test('operatorFunctions.divide throws error for division by zero', () => {
        expect(() => calculator.operatorFunctions.divide(10, 0)).toThrow('Division by zero');
    });
});