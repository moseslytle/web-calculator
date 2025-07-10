// Created 07/09/2025 by Paulina Salazar

const memoryFunctions = require('../js/memoryButtons.js'); 

describe('Calculator Memory Function Tests', () => {
  let calculator;

  beforeEach(() => {
    // Properties used for memory functions are initialized
    calculator = new Calculator();
    calculator.memoryValue = 0;
    calculator.currentValue = '0';
    calculator.waitingForOperand = false;

    // updateDisplay and updateClearButtonText is mocked for testing only
    calculator.updateDisplay = jest.fn();
    calculator.updateClearButtonText = jest.fn();
  });

  test('memoryClear function sets memoryValue to 0 and waitingForOperand to true', () => {
    calculator.memoryValue = 1;
    calculator.waitingForOperand = false;

    calculator.memoryClear();

    expect(calculator.memoryValue).toBe(0);
    expect(calculator.waitingForOperand).toBe(true);
  });

  test('memoryRecall function updates currentValue from memoryValue and sets waitingForOperand to true', () => {
    calculator.memoryValue = 10;

    calculator.memoryRecall();

    expect(calculator.currentValue).toBe('10');
    expect(calculator.waitingForOperand).toBe(true);
    // mock updateDisplay and updateClearButtonText but test it is being called
    expect(calculator.updateDisplay).toHaveBeenCalled();
    expect(calculator.updateClearButtonText).toHaveBeenCalled();
  });

  test('memoryStore function stores currentValue in memoryValue and sets waitingForOperand to true', () => {
    calculator.currentValue = '10';

    calculator.memoryStore();

    expect(calculator.memoryValue).toBeCloseTo(10);
    expect(calculator.waitingForOperand).toBe(true);
  });

  test('memoryStore function sets Error and calls updateDisplay when currentValue is NaN', () => {
    calculator.currentValue = 'xxx';

    calculator.memoryStore();

    expect(calculator.currentValue).toBe('Error');
    // mock updateDisplay and updateClearButtonText but test it is being called
    expect(calculator.updateDisplay).toHaveBeenCalled();
    expect(calculator.updateClearButtonText).toHaveBeenCalled();
  });

  test('memoryAdd function adds currentValue to memoryValue and sets waitingForOperand to true', () => {
    calculator.memoryValue = 10;
    calculator.currentValue = '10';

    calculator.memoryAdd();

    expect(calculator.memoryValue).toBe(20);
    expect(calculator.waitingForOperand).toBe(true);
  });

  test('memoryAdd function sets Error if currentValue is NaN', () => {
    calculator.currentValue = 'xxx';

    calculator.memoryAdd();

    expect(calculator.currentValue).toBe('Error');
    // mock updateDisplay and updateClearButtonText but test it is being called
    expect(calculator.updateDisplay).toHaveBeenCalled();
    expect(calculator.updateClearButtonText).toHaveBeenCalled();
  });

  test('memorySubtract function subtracts currentValue from memoryValue and sets waitingForOperand to true', () => {
    calculator.memoryValue = 20;
    calculator.currentValue = '10';

    calculator.memorySubtract();

    expect(calculator.memoryValue).toBe(10);
    expect(calculator.waitingForOperand).toBe(true);
  });

  test('memorySubtract function sets Error if currentValue is NaN', () => {
    calculator.currentValue = 'xxx';

    calculator.memorySubtract();

    expect(calculator.currentValue).toBe('Error');
    // mock updateDisplay and updateClearButtonText but test it is being called
    expect(calculator.updateDisplay).toHaveBeenCalled();
    expect(calculator.updateClearButtonText).toHaveBeenCalled();
  });
});
