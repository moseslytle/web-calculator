// Created 07/06/2025 By Linus Xiong
// Edited 7/6/2025 by Joshua, add the clear function
// Edited 7/7/2025 by Joshua, fix the bug that equal button not clear the state of calc properly
// Edited 7/8/2025 bu Joshua, fix the decimal display bug
// Edited 7/8/2025 by Moses Lytle, add keyboard support for calculator
window.onload = addKeyboard;

// Created 07/06/2025 By Linus Xiong
// Edited 7/7/2025 by Joshua, remove operator button from euqals, fix the bug that equal button not clear the state of calc properly
// Edited 7/7/2025 by Paulina, memory subtract button implemented
// Edited 7/8/2025 bu Joshua, fix the decimal display bug
// Edited 7/8/2025 by Moses Lytle, add keyboard support for calculator and add constant buttons
// Edited 7/9/2025 by Moses Lytle, add constant buttons styling. 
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
            { classes: ['button', 'number-button', 'zero-button'], name: '0', text: '0' },
            { classes: ['button'], name: 'decimal', text: '.' },
            { classes: ['button', 'equals-button'], name: 'equals', text: '=' },
        ]
    },

    // Memory function row
    {
        containerClass: 'memory-row',
        buttons: [
            { classes: ['button', 'memory-button'], name: 'memory-clear', text: 'MC' },
            { classes: ['button', 'memory-button'], name: 'memory-recall', text: 'MR' },
            { classes: ['button', 'memory-button'], name: 'memory-subtract', text: 'M-' },
            { classes: ['button', 'memory-button'], name: 'memory-add', text: 'M+' },
        ]
    },

    // Scientific Computing Function Row
    {
        containerClass: 'scientific-row',
        buttons: [
            { classes: ['button', 'scientific-button'], name: 'square-root', text: '√' },
            { classes: ['button', 'scientific-button'], name: 'power', text: 'x²' },
            { classes: ['button', 'scientific-button'], name: 'sin', text: 'sin' },
            { classes: ['button', 'scientific-button'], name: 'cos', text: 'cos' },
        ]
    },

    // Mathematical Constants Row
    {
        containerClass: 'scientific-row',
        buttons: [
            { classes: ['button', 'scientific-button'], name: 'pi', text: 'π' },
            { classes: ['button', 'scientific-button'], name: 'e', text: 'e' },
            { classes: ['button', 'scientific-button'], name: 'reciprocal', text: '1/x' },
            { classes: ['button', 'scientific-button'], name: 'abs', text: '|x|' },
        ]
    },

    // Additional Functions Row
    {
        containerClass: 'scientific-row',
        buttons: [
            { classes: ['button', 'scientific-button'], name: 'ln', text: 'ln' },
            { classes: ['button', 'scientific-button'], name: 'factorial', text: 'n!' },
        ]
    }
];

// Created 07/06/2025 By Linus Xiong
// Edited 7/6/2025 by Joshua, add the clear button
// Edited 7/7/2025 by Joshua, add the plus and minus button initialization
// Edited 7/7/2025 by Joshua, add the scientific buttons initialization
// Edited 7/7/2025 by Paulina, added Memory buttons initialization
// Edited 7/8/2025 by Paulina, added percentage button initialization
// Edited 7/8/2025 by Moses, add all keyboard into html and constant buttons
function addKeyboard() {
    let keyboard = generateCalculatorButtons();
    let displayDiv = document.getElementsByName("display")[0];
    displayDiv.insertAdjacentElement('afterend', keyboard);

    initializeNumericButtons();
    initializeEqualButton();
    initializeOperatorButtons();
    initializeClearButton();
    initializePlusMinusButton();
    initializeScientificButtons();
    initializeMemoryButtons();
    initializePercentageButton();
    initializeKeyboardSupport();
    initializeConstantButtons();
}

// Created 07/06/2025 By Linus Xiong
// Create button dom into html
function createButton(options = {}) {
    const {
        classes = [],
        spanText = '',
        name = '',
    } = options
    let button = document.createElement("button");
    if (Array.isArray(classes)) {
        button.classList.add(...classes);
    } else if (classes) {
        button.classList.add(classes);
    }
    button.setAttribute('name', name);

    let span = document.createElement('span');
    span.classList.add('button-text');
    span.textContent = spanText;
    button.appendChild(span);

    return button;
}

// Created 07/06/2025 By Linus Xiong
// Create a button container
function createButtonContainer(containerData) {
    let container = document.createElement("div");
    container.classList.add(containerData.containerClass);

    containerData.buttons.forEach(buttonData => {
        let button = createButton({
            classes: buttonData.classes,
            spanText: buttonData.text,
            name: buttonData.name
        });
        container.appendChild(button);
    });

    return container;
}

// Created 07/06/2025 By Linus Xiong
// Generate all calculator buttons
function generateCalculatorButtons() {
    let mainContainer = document.createElement("div");

    calculatorButtons.forEach(containerData => {
        let container = createButtonContainer(containerData);
        mainContainer.appendChild(container);
    });

    return mainContainer;
}

// Created 07/06/2025 By Linus Xiong
// Basic button click feedback
document.querySelectorAll('.button').forEach(button => {
    button.addEventListener('click', function () {
        // Add visual feedback
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = '';
        }, 100);
    });
});