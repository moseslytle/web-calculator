// Created 07/06/2025 By Linus Xiong
// Edited 7/6/2025 by Joshua, add the clear function
// Edited 7/7/2025 by Joshua, fix the bug that equal button not clear the state of calc properly
// Edited 7/8/2025 bu Joshua, fix the decimal display bug
// Edited 7/8/2025 by Moses Lytle, add keyboard support for calculator
// Edited 7/9/2025 By Linus, remove other initialization functions and add the initializeApp function to initialize the app
// Edited 7/9/2025 by Paulina, added tangent button
// Edited 7/9/2025 By Linus, add toggleScientificMode


// Created 07/06/2025 By Linus Xiong
// Edited 7/7/2025 by Joshua, remove operator button from euqals, fix the bug that equal button not clear the state of calc properly
// Edited 7/7/2025 by Paulina, memory subtract button implemented
// Edited 7/8/2025 bu Joshua, fix the decimal display bug
// Edited 7/8/2025 by Moses Lytle, add keyboard support for calculator and add constant buttons
// Edited 7/9/2025 by Moses Lytle, add constant buttons styling. 
// Edited 7/9/2025 by Moses Lytle. add calculator constructor for testing purposes

const calculatorButtons = [
    // Main button grid
    {
        containerClass: 'button-grid',
        buttons: [
            // row 1
            { classes: ['button', 'function-button'], name: 'clear', text: 'AC' },
            { classes: ['button', 'function-button'], name: 'plus-minus', text: '+/-' },
            { classes: ['button', 'function-button'], name: 'percent', text: '%' },
            { classes: ['button', 'operator-button'], name: 'divide', text: '÷' },

            // row 2
            { classes: ['button', 'number-button'], name: '7', text: '7' },
            { classes: ['button', 'number-button'], name: '8', text: '8' },
            { classes: ['button', 'number-button'], name: '9', text: '9' },
            { classes: ['button', 'operator-button'], name: 'multiply', text: '×' },

            // row 3
            { classes: ['button', 'number-button'], name: '4', text: '4' },
            { classes: ['button', 'number-button'], name: '5', text: '5' },
            { classes: ['button', 'number-button'], name: '6', text: '6' },
            { classes: ['button', 'operator-button'], name: 'subtract', text: '−' },

            // row 4
            { classes: ['button', 'number-button'], name: '1', text: '1' },
            { classes: ['button', 'number-button'], name: '2', text: '2' },
            { classes: ['button', 'number-button'], name: '3', text: '3' },
            { classes: ['button', 'operator-button'], name: 'add', text: '+' },

            // row 5
            { classes: ['button', 'dark-button'], name: 'mode', text: '<i class="fa-solid fa-calculator" style="color: #ffffff;"></i>', icon: true },
            { classes: ['button', 'number-button'], name: '0', text: '0' },
            { classes: ['button', 'dark-button'], name: 'decimal', text: '.' },
            { classes: ['button'], name: 'equals', text: '=' },
        ]
    },

    // Memory function row
    {
        containerClass: 'scientific-row',
        buttons: [
            { classes: ['button', 'scientific-button'], name: 'memory-clear', text: 'MC' },
            { classes: ['button', 'scientific-button'], name: 'memory-recall', text: 'MR' },
            { classes: ['button', 'scientific-button'], name: 'memory-subtract', text: 'M-' },
            { classes: ['button', 'scientific-button'], name: 'memory-add', text: 'M+' },
            { classes: ['button', 'scientific-button'], name: 'square-root', text: '<i class="fa-solid fa-square-root-variable" style="color: #ffffff;"></i>', icon: true },
            { classes: ['button', 'scientific-button'], name: 'power', text: 'x²' },
        ]
    },

    // Mathematical Constants Row
    {
        containerClass: 'scientific-row',
        buttons: [
            { classes: ['button', 'scientific-button'], name: 'pi', text: 'π' },
            { classes: ['button', 'scientific-button'], name: 'e', text: 'e' },
            { classes: ['button', 'scientific-button'], name: 'reciprocal', text: '1/x' },
            { classes: ['button', 'scientific-button'], name: 'tan', text: 'tan' },
            { classes: ['button', 'scientific-button'], name: 'ln', text: 'ln' },
            { classes: ['button', 'scientific-button'], name: 'factorial', text: 'n!' },
        ]
    },

    // Scientific Computing Function Row
    {
        containerClass: 'scientific-row',
        buttons: [
            { classes: ['button', 'scientific-button'], name: 'sin', text: 'sin' },
            { classes: ['button', 'scientific-button'], name: 'cos', text: 'cos' },
            { classes: ['button', 'scientific-button'], name: 'abs', text: '|x|' },
            { classes: ['button', 'scientific-button'], name: 'tanh', text: 'tanh' },
        ]
    }
];


// Created 07/06/2025 By Linus Xiong
const initializeApp = async () => {
    try {
        await initializeNumericButtons();
        await initializeEqualButton();
        await initializeOperatorButtons();
        await initializeClearButton();
        await initializePlusMinusButton();
        await initializeScientificButtons();
        await initializeMemoryButtons();
        await initializePercentageButton();
        await initializeKeyboardSupport();
        await initializeConstantButtons();
        await initializeHistoryManagerButton();

        // Initially hide scientific rows
        const scientificRows = document.querySelectorAll('.scientific-row');
        scientificRows.forEach(row => {
            row.classList.add('hidden');
        });
        console.log('Application initialization completed successfully.');
    } catch (error) {
        console.error('Initialization failed:', error);
    }
};

// Created 07/06/2025 by Linus Xiong
// Edited 7/6/2025 by Joshua, add a flag to track if the calc is completed
// Edited 7/7/2025 by Paulina, added memoryValue.
// Constructor Creation
function Calculator() {
    this.currentValue = '0';
    this.memoryValue = 0;
    this.accumulator = 0;
    this.operator = null;
    this.waitingForOperand = false;
    this.operationComplete = false;
    this.scientificMode = false;
}

var calculator = new Calculator();

document.addEventListener('DOMContentLoaded', () => {
    calculator.addKeyboard();
    // Initialize the application after the DOM is fully loaded
    console.log('DOM fully loaded and parsed. Initializing application...');
    // Call the main initialization function
    initializeApp();

});

// Created 07/06/2025 By Linus Xiong
// Edited 7/6/2025 by Joshua, add the clear button
// Edited 7/7/2025 by Joshua, add the plus and minus button initialization
// Edited 7/7/2025 by Joshua, add the scientific buttons initialization
// Edited 7/7/2025 by Paulina, added Memory buttons initialization
// Edited 7/8/2025 by Paulina, added percentage button initialization
// Edited 7/8/2025 by Moses, add all keyboard into html and constant buttons
// Edited 7/9/2025 By Linus, remove other initialization functions and add the initializeApp function to initialize the app

/**
 * Adds a keyboard interface to the calculator by generating buttons and initializing event handlers
 * @function addKeyboard
 * @returns {void}
 */
Calculator.prototype.addKeyboard = function () {
    let keyboard = calculator.generateCalculatorContainers();
    let displayDiv = document.getElementsByName("display")[0];
    displayDiv.insertAdjacentElement('afterend', keyboard);
}

// Created 07/06/2025 By Linus Xiong
/**
 * Creates a button DOM element with specified options
 * @function createButton
 * @param {Object} [options={}] - Configuration options for the button
 * @param {string[]|string} [options.classes=[]] - CSS classes to apply to the button
 * @param {string} [options.text=''] - Text content for the button's span element
 * @param {string} [options.name=''] - Name attribute for the button
 * @param {string} [options.icon=flase] - icon attribute for the button
 * @returns {HTMLButtonElement} The created button element
 * @author Linus Xiong
 */
Calculator.prototype.createButton = function (options = {}) {
    const {
        classes = [],
        text = '',
        name = '',
        icon = false,
    } = options
    let button = document.createElement("button");
    if (Array.isArray(classes)) {
        button.classList.add(...classes);
    } else if (classes) {
        button.classList.add(classes);
    }
    button.setAttribute('name', name);
    if (icon) {
        button.innerHTML = text;
    } else {
        let span = document.createElement('span');
        span.classList.add('button-text');
        span.textContent = text;
        button.appendChild(span);
    }


    return button;
}

// Created 07/06/2025 By Linus Xiong
/**
 * Creates a container div with multiple buttons based on provided data
 * @function createButtonContainer
 * @param {Object} containerData - Configuration object for the container
 * @param {string} containerData.containerClass - CSS class for the container
 * @param {Object[]} containerData.buttons - Array of button configuration objects
 * @param {string[]|string} containerData.buttons[].classes - CSS classes for the button
 * @param {string} containerData.buttons[].text - Display text for the button
 * @param {string} containerData.buttons[].name - Name attribute for the button
 * @returns {HTMLDivElement} The created container element with buttons
 * @author Linus Xiong
 */
Calculator.prototype.createButtonContainer = function (containerData) {
    let container = document.createElement("div");
    container.classList.add(containerData.containerClass);

    containerData.buttons.forEach(buttonData => {
        let button = calculator.createButton({
            classes: buttonData.classes,
            text: buttonData.text,
            name: buttonData.name,
            icon: buttonData.icon,
        });
        container.appendChild(button);
    });

    return container;
}

// Created 07/06/2025 By Linus Xiong
/**
 * Generates the complete calculator button layout by creating containers for all button groups
 * @function generateCalculatorContainers
 * @returns {HTMLDivElement} The main container element containing all calculator buttons
 * @author Linus Xiong
 */
Calculator.prototype.generateCalculatorContainers = function () {
    let mainContainer = document.createElement("div");

    calculatorButtons.forEach(containerData => {
        let container = calculator.createButtonContainer(containerData);
        mainContainer.appendChild(container);
    });

    return mainContainer;
}

// Created 07/06/2025 By Linus Xiong
/**
 * Adds click event listeners to all calculator buttons for visual feedback
 * @function
 * @returns {void}
 * @author Linus Xiong
 */
document.querySelectorAll('.button').forEach(button => {
    button.addEventListener('click', function () {
        // Add visual feedback
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = '';
        }, 100);
    });
});

// Created 07/09/2025 By Linus Xiong
/**
 * Toggles the scientific mode of the calculator on/off.
 * 
 * @memberof Calculator
 * @function toggleScientificMode
 * @returns {void}
 */
Calculator.prototype.toggleScientificMode = function () {
    this.scientificMode = !this.scientificMode;
    const scientificRows = document.querySelectorAll('.scientific-row');
    scientificRows.forEach(row => {
        if (this.scientificMode) {
            row.classList.remove('hidden');
        } else {
            row.classList.add('hidden');
        }
    });
};
