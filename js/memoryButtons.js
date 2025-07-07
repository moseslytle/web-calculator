// Created 07/03/2025 by Paulina Salazar
// Edited 07/05/2025 by Paulina Salazar - added parseFloat and String to get proper number.
// Edited 07/06/2025 by Paulina Salazar - implemented event listeners.

/**
 * Created 07/03/2025 by Paulina Salazar
 * 
 * Memory is cleared, used for MC calculator function.
 * Stored memory value is set to 0.
 */
Calculator.prototype.memoryClear = function() {
    this.memoryValue = 0;
}

/**
 * Created 07/03/2025 by Paulina Salazar
 * Edited 07/05/2025 by Paulina Salazar - changed to return string of value.
 * 
 * Recalls the value stored in memory, used for MR calculator function.
 */
Calculator.prototype.memoryRecall = function() {
    this.displayValue = String(this.memoryValue);
    this.waitingForOperand = true;
    this.updateDisplay();
}

/**
 * Created 07/03/2025 by Paulina Salazar
 * Edited 07/05/2025 by Paulina Salazar - changed to save as float value.
 * 
 * Stores the displayed value in memory, used for MS calculator function.
 */
Calculator.prototype.memoryStore = function() {
    this.memoryValue = parseFloat(this.displayValue);
    this.waitingForOperand = true;
}

/**
 * Created 07/03/2025 by Paulina Salazar
 * Edited 07/05/2025 by Paulina Salazar - changed to save as float value.
 * 
 * Adds the displayed value and the memory value, updating the memory value, used for M+ calculator function.
 */
Calculator.prototype.memoryAdd = function() {
    this.memoryValue += parseFloat(this.displayValue);
    this.waitingForOperand = true;
}

/**
 * Created 07/03/2025 by Paulina Salazar
 * Edited 07/05/2025 by Paulina Salazar - changed to save as float value.
 * 
 * Subtracts the displayed value from the memory value, updating the memory value, used for M- calculator function.
 */
Calculator.prototype.memorySubtract = function() {
    this.memoryValue -= parseFloat(this.displayValue);
    this.waitingForOperand = true;
}

/**
 * Created 07/06/2025 by Paulina Salazar
 * 
 * When the button related to a function is pressed, the function is called.
 */
function initializeMemoryButtons() {
    var memoryButtons = document.querySelectorAll('.memory-button');
    memoryButtons.forEach(button => {
        button.addEventListener("click", function() {
            var memoryFunction = this.getAttribute('name');
            switch(memoryFunction) {
                case "memory-clear":
                    calculator.memoryClear()
                    break;
                case "memory-recall":
                    calculator.memoryRecall();
                    break;
                case "memory-store":
                    calculator.memoryStore();
                    break;
                case "memory-add":
                    calculator.memoryAdd();
                    break;
                case "memory-subtract":
                    calculator.memorySubtract();
                break;
            }   
        });
    });
}