// Created 07/09/2025 by Moses Lytle - Initial Jest tests for mathematical constants and functions
// Edited 07/09/2025 by Moses Lytle - Changed calculator constructor to use calculatorTest.js


const Calculator = require('../js/calculatorTest.js');
const constantFunctions = require('../js/constantButtons.js');

// Iniitial test suite setup
describe('Calculator Constant Button Tests', () => {
    let calculator;

    beforeEach(() => {
        // Initialize Calculator with required properties
        calculator = new Calculator();
        calculator.currentValue = '0';
        calculator.accumulator = 0;
        calculator.currentOperator = null;
        calculator.waitingForOperand = false;
        calculator.operationComplete = false;

        // Mock updateDisplay and updateClearButtonText for testing
        calculator.updateDisplay = jest.fn();
        calculator.updateClearButtonText = jest.fn();
    });

    // Test cases for mathematical constants and functions
    describe('Mathematical Constants', () => {
        test('insertPi function inserts π value and sets proper state', () => {
            calculator.insertPi();

            expect(calculator.currentValue).toBe(Math.PI.toString().substring(0, 10));
            expect(calculator.operationComplete).toBe(true);
            expect(calculator.waitingForOperand).toBe(false);
            expect(calculator.updateDisplay).toHaveBeenCalled();
            expect(calculator.updateClearButtonText).toHaveBeenCalled();
        });

        test('insertE function inserts e value and sets proper state', () => {
            calculator.insertE();

            expect(calculator.currentValue).toBe(Math.E.toString().substring(0, 10));
            expect(calculator.operationComplete).toBe(true);
            expect(calculator.waitingForOperand).toBe(false);
            expect(calculator.updateDisplay).toHaveBeenCalled();
            expect(calculator.updateClearButtonText).toHaveBeenCalled();
        });
    });

    // Test cases for reciprocal function (1/x)
    describe('Reciprocal Function (1/x)', () => {
        test('reciprocal calculates 1/x for positive numbers', () => {
            calculator.currentValue = '5';

            calculator.reciprocal();

            expect(calculator.currentValue).toBe('0.2');
            expect(calculator.operationComplete).toBe(true);
            expect(calculator.waitingForOperand).toBe(false);
            expect(calculator.updateDisplay).toHaveBeenCalled();
            expect(calculator.updateClearButtonText).toHaveBeenCalled();
        });

        test('reciprocal calculates 1/x for negative number', () => {
            calculator.currentValue = '-4';

            calculator.reciprocal();

            expect(calculator.currentValue).toBe('-0.25');
            expect(calculator.operationComplete).toBe(true);
            expect(calculator.waitingForOperand).toBe(false);
        });

        test('reciprocal handles division by zero', () => {
            calculator.currentValue = '0';

            calculator.reciprocal();

            expect(calculator.currentValue).toBe('Error');
            expect(calculator.operationComplete).toBe(true);
            expect(calculator.waitingForOperand).toBe(false);
        });

        test('reciprocal handles invalid input (NaN)', () => {
            calculator.currentValue = 'invalid';

            calculator.reciprocal();

            expect(calculator.currentValue).toBe('Error');
            expect(calculator.operationComplete).toBe(true);
            expect(calculator.waitingForOperand).toBe(false);
        });
    });

    // Test cases for absolute value function (|x|)
    describe('Absolute Value Function (|x|)', () => {
        test('absoluteValue calculates |x| for positive numbers', () => {
            calculator.currentValue = '5.5';

            calculator.absoluteValue();

            expect(calculator.currentValue).toBe('5.5');
            expect(calculator.operationComplete).toBe(true);
            expect(calculator.waitingForOperand).toBe(false);
            expect(calculator.updateDisplay).toHaveBeenCalled();
            expect(calculator.updateClearButtonText).toHaveBeenCalled();
        });

        test('absoluteValue calculates |x| for negative numbers', () => {
            calculator.currentValue = '-7.3';

            calculator.absoluteValue();

            expect(calculator.currentValue).toBe('7.3');
            expect(calculator.operationComplete).toBe(true);
            expect(calculator.waitingForOperand).toBe(false);
        });

        test('absoluteValue handles zero', () => {
            calculator.currentValue = '0';

            calculator.absoluteValue();

            expect(calculator.currentValue).toBe('0');
            expect(calculator.operationComplete).toBe(true);
            expect(calculator.waitingForOperand).toBe(false);
        });

        test('absoluteValue handles invalid input (NaN)', () => {
            calculator.currentValue = 'invalid';

            calculator.absoluteValue();

            expect(calculator.currentValue).toBe('Error');
            expect(calculator.operationComplete).toBe(true);
            expect(calculator.waitingForOperand).toBe(false);
        });
    });

    // Test cases for natural logarithm function (ln)
    describe('Natural Logarithm Function (ln)', () => {
        test('naturalLog calculates ln(x) for positive numbers', () => {
            calculator.currentValue = '2.718281828459045'; // approximately e

            calculator.naturalLog();

            expect(parseFloat(calculator.currentValue)).toBeCloseTo(1, 5);
            expect(calculator.operationComplete).toBe(true);
            expect(calculator.waitingForOperand).toBe(false);
            expect(calculator.updateDisplay).toHaveBeenCalled();
            expect(calculator.updateClearButtonText).toHaveBeenCalled();
        });

        test('naturalLog calculates ln(1) equals 0', () => {
            calculator.currentValue = '1';

            calculator.naturalLog();

            expect(calculator.currentValue).toBe('0');
            expect(calculator.operationComplete).toBe(true);
            expect(calculator.waitingForOperand).toBe(false);
        });

        test('naturalLog handles zero input', () => {
            calculator.currentValue = '0';

            calculator.naturalLog();

            expect(calculator.currentValue).toBe('Error');
            expect(calculator.operationComplete).toBe(true);
            expect(calculator.waitingForOperand).toBe(false);
        });

        test('naturalLog handles negative input', () => {
            calculator.currentValue = '-5';

            calculator.naturalLog();

            expect(calculator.currentValue).toBe('Error');
            expect(calculator.operationComplete).toBe(true);
            expect(calculator.waitingForOperand).toBe(false);
        });

        test('naturalLog handles invalid input (NaN)', () => {
            calculator.currentValue = 'invalid';

            calculator.naturalLog();

            expect(calculator.currentValue).toBe('Error');
            expect(calculator.operationComplete).toBe(true);
            expect(calculator.waitingForOperand).toBe(false);
        });
    });

    // Test cases for factorial function (n!)
    describe('Factorial Function (n!)', () => {
        test('factorial calculates 0! equals 1', () => {
            calculator.currentValue = '0';

            calculator.factorial();

            expect(calculator.currentValue).toBe('1');
            expect(calculator.operationComplete).toBe(true);
            expect(calculator.waitingForOperand).toBe(false);
            expect(calculator.updateDisplay).toHaveBeenCalled();
            expect(calculator.updateClearButtonText).toHaveBeenCalled();
        });

        test('factorial calculates 1! equals 1', () => {
            calculator.currentValue = '1';

            calculator.factorial();

            expect(calculator.currentValue).toBe('1');
            expect(calculator.operationComplete).toBe(true);
            expect(calculator.waitingForOperand).toBe(false);
        });

        test('factorial calculates 5! equals 120', () => {
            calculator.currentValue = '5';

            calculator.factorial();

            expect(calculator.currentValue).toBe('120');
            expect(calculator.operationComplete).toBe(true);
            expect(calculator.waitingForOperand).toBe(false);
        });

        test('factorial calculates 10! correctly', () => {
            calculator.currentValue = '10';

            calculator.factorial();

            expect(calculator.currentValue).toBe('3628800');
            expect(calculator.operationComplete).toBe(true);
            expect(calculator.waitingForOperand).toBe(false);
        });

        test('factorial handles large numbers (> 170)', () => {
            calculator.currentValue = '171';

            calculator.factorial();

            expect(calculator.currentValue).toBe('Infinity');
            expect(calculator.operationComplete).toBe(true);
            expect(calculator.waitingForOperand).toBe(false);
        });

        test('factorial handles negative numbers', () => {
            calculator.currentValue = '-5';

            calculator.factorial();

            expect(calculator.currentValue).toBe('Error');
            expect(calculator.operationComplete).toBe(true);
            expect(calculator.waitingForOperand).toBe(false);
        });

        test('factorial handles non-integer numbers', () => {
            calculator.currentValue = '5.5';

            calculator.factorial();

            expect(calculator.currentValue).toBe('Error');
            expect(calculator.operationComplete).toBe(true);
            expect(calculator.waitingForOperand).toBe(false);
        });

        test('factorial handles invalid input (NaN)', () => {
            calculator.currentValue = 'invalid';

            calculator.factorial();

            expect(calculator.currentValue).toBe('Error');
            expect(calculator.operationComplete).toBe(true);
            expect(calculator.waitingForOperand).toBe(false);
        });
    });

    // Edge cases and integration tests
    describe('Edge Cases and Integration', () => {

        test('constants provide expected precision (10 digits)', () => {
            calculator.insertPi();
            expect(calculator.currentValue.length).toBe(10);

            calculator.insertE();
            expect(calculator.currentValue.length).toBe(10);
        });

        test('mathematical accuracy for known values', () => {
            // Test π approximation
            calculator.insertPi();
            expect(parseFloat(calculator.currentValue)).toBeCloseTo(3.141592654, 5);

            // Test e approximation
            calculator.insertE();
            expect(parseFloat(calculator.currentValue)).toBeCloseTo(2.718281828, 5);

            // Test reciprocal precision
            calculator.currentValue = '2';
            calculator.reciprocal();
            expect(parseFloat(calculator.currentValue)).toBeCloseTo(0.5, 10);
        });
    });
});
