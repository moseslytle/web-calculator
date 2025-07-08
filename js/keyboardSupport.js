// Created 7/8/2025 by Moses Lytle - Keyboard input support for calculator

/**
 * Created 7/8/2025 by Moses Lytle
 * 
 * Handles tghe keyboard input events; maps them to calculator functions.
 * Supports numbers, operators, equals, decimal point, and clear operations.
 * 
 * @param {KeyboardEvent} event - keyboard event containing the pressed key
 * @modifies calculator state with existing calculator methods
 * @ensures Keyboard input behaves identically to button clicks
 */
function handleKeyboardInput(event) {
    const key = event.key;

    // Number keys (0-9)
    if (/^[0-9]$/.test(key)) {
        calculator.inputNumber(key);
        event.preventDefault();
    }

    // Decimal point
    else if (key === '.') {
        calculator.inputDecimal();
        event.preventDefault();
    }

    // Operators
    else if (key === '+') {
        calculator.handleOperator('add');
        event.preventDefault();
    }
    else if (key === '-') {
        calculator.handleOperator('subtract');
        event.preventDefault();
    }
    else if (key === '*') {
        calculator.handleOperator('multiply');
        event.preventDefault();
    }
    else if (key === '/') {
        calculator.handleOperator('divide');
        event.preventDefault();
    }

    // Equals (Enter or =)
    else if (key === 'Enter' || key === '=') {
        calculator.calculate();
        event.preventDefault();
    }

    // Clear (Escape)
    else if (key === 'Escape') {
        calculator.clear();
        event.preventDefault();
    }
}

/**
 * Created 7/8/2025
 * 
 * Initializes keyboard event listeners for the calculator.
 * Attaches keydown event handler to the document for global keyboard support.
 * 
 * @modifies document event listeners
 * @ensures Keyboard input is enabled for the calculator
 */
function initializeKeyboardSupport() {
    document.addEventListener('keydown', handleKeyboardInput);
}
