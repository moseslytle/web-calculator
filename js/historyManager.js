// Created 7/9/2025 By Linus

/**
 * Created 7/9/2025 By Linus
 * History Manager - Independent module for managing calculation history
 */
function HistoryManager() {
    this.HISTORY_KEY = 'calculator_history';
    this.calculationHistory = [];
    this.loadHistory();
}

/**
 * Created 7/9/2025 By Linus
 * Loads calculation history from localStorage
 * 
 * @function loadHistory
 * @memberof HistoryManager
 * @modifies this.calculationHistory
 * @ensures History data is loaded from localStorage or initialized as empty array
 */
HistoryManager.prototype.loadHistory = function () {
    const saved = JSON.parse(localStorage.getItem(this.HISTORY_KEY) || '[]');
    this.calculationHistory = saved;
};

/**
 * Created 7/9/2025 By Linus
 * Saves a calculation to history
 * 
 * @function saveCalculation
 * @memberof HistoryManager
 * @param {Object} item - Calculation record containing expression, result, timestamp
 * @param {string} item.expression - The mathematical expression (e.g., "5 + 3")
 * @param {string} item.result - The calculation result
 * @param {string} item.timestamp - Formatted timestamp of calculation
 * @modifies this.calculationHistory, localStorage
 * @ensures New calculation is added to beginning of history, limited to 100 entries
 */
HistoryManager.prototype.saveCalculation = function (item) {
    this.calculationHistory.unshift(item);
    if (this.calculationHistory.length > 100) {
        this.calculationHistory = this.calculationHistory.slice(0, 100);
    }
    localStorage.setItem(this.HISTORY_KEY, JSON.stringify(this.calculationHistory));
};

/**
 * Created 7/9/2025 By Linus
 * Clears all calculation history
 * 
 * @function clearHistory
 * @memberof HistoryManager
 * @modifies this.calculationHistory, localStorage
 * @ensures All history records are removed from memory and storage
 */
HistoryManager.prototype.clearHistory = function () {
    this.calculationHistory = [];
    localStorage.removeItem(this.HISTORY_KEY);
};

/**
 * Created 7/9/2025 By Linus
 * Deletes a specific history item by index
 * 
 * @function deleteItem
 * @memberof HistoryManager
 * @param {number} index - Index of the record to delete
 * @modifies this.calculationHistory, localStorage
 * @ensures Specified record is removed from history
 */
HistoryManager.prototype.deleteItem = function (index) {
    this.calculationHistory.splice(index, 1);
    localStorage.setItem(this.HISTORY_KEY, JSON.stringify(this.calculationHistory));
};

/**
 * Created 7/9/2025 By Linus
 * Gets all calculation history records
 * 
 * @function getHistory
 * @memberof HistoryManager
 * @returns {Array<Object>} Array of calculation history records
 * @ensures Returns current history without modifying it
 */
HistoryManager.prototype.getHistory = function () {
    return this.calculationHistory;
};

const historyManager = new HistoryManager();
const originalCalculate = Calculator.prototype.calculate;

/**
 * Created 7/9/2025 By Linus
 * Enhanced calculation method that adds history recording to existing calculation logic
 * Calls original calculation logic then saves history record
 * 
 * @function calculateWithHistory
 * @memberof Calculator
 * @modifies currentValue, accumulator, operationComplete, waitingForOperand, calculationHistory
 * @ensures Calculation is performed and result is saved to history
 */
Calculator.prototype.calculateWithHistory = function () {
    // Get state before calculation
    const previousValue = this.accumulator || this.currentValue;
    const currentValue = this.currentValue;
    const operation = this.operator;
    originalCalculate.call(this);
    this.saveToHistory(previousValue, operation, currentValue, this.currentValue);
};

/**
 * Created 7/9/2025 By Linus
 * Saves a calculation record to history
 * 
 * @function saveToHistory
 * @memberof Calculator
 * @param {string} prev - First operand
 * @param {string} op - Operator symbol
 * @param {string} current - Second operand
 * @param {number} result - Calculation result
 * @modifies calculationHistory through historyManager
 * @ensures Calculation record is formatted and saved to history
 */
Calculator.prototype.saveToHistory = function (prev, op, current, result) {
    const expression = `${prev} ${op} ${current}`;
    const historyItem = {
        expression: expression,
        result: result.toString(),
        timestamp: new Date().toLocaleString('en-US')
    };

    historyManager.saveCalculation(historyItem);
};


/**
 * Created 7/9/2025 By Linus
 * Opens the history modal dialog
 * 
 * @function openHistoryModal
 * @global
 * @modifies DOM elements - shows history modal
 * @ensures History modal is displayed with current history data
 */
HistoryManager.prototype.openHistoryModal = function () {
    historyManager.loadHistory();
    historyManager.renderHistoryList();
    const modal = document.getElementsByName('historyOverlay')[0];
    if (modal) {
        modal.classList.add('active');
    }
}

/**
 * Created 7/9/2025 By Linus
 * Closes the history modal dialog
 * 
 * @function closeHistoryModal
 * @global
 * @modifies DOM elements - hides history modal
 * @ensures History modal is hidden from view
 */
HistoryManager.prototype.closeHistoryModal = function () {
    const modal = document.getElementsByName('historyOverlay')[0];
    if (modal) {
        modal.classList.remove('active');
    }
}

/**
 * Created 7/9/2025 By Linus
 * Renders the history list in the modal
 * 
 * @function renderHistoryList
 * @global
 * @modifies DOM elements - updates history list content
 * @ensures History list displays current records or empty state message
 */
HistoryManager.prototype.renderHistoryList = function () {
    const historyList = document.getElementsByName('historyList')[0];
    const emptyHistory = document.getElementsByName('emptyHistory')[0];
    const history = historyManager.getHistory();

    if (history.length === 0) {
        historyList.style.display = 'none';
        emptyHistory.style.display = 'block';
        return;
    }

    historyList.style.display = 'block';
    emptyHistory.style.display = 'none';

    historyList.innerHTML = history.map((item, index) => `
        <li class="history-item">
            <div class="history-item-content">
                <div class="history-expression">${item.expression}</div>
                <div class="history-result">= ${item.result}</div>
                <div class="history-time">${item.timestamp}</div>
            </div>
        </li>
    `).join('');
}


/**
 * Created 7/9/2025 By Linus
 * Clears all calculation history after user confirmation
 * 
 * @function clearHistory
 * @global
 * @modifies calculationHistory, DOM elements
 * @ensures All history is cleared if user confirms the action
 */
HistoryManager.prototype.confirmClearHistory = function () {
    if (confirm('Are you sure you want to clear all calculation history?')) {
        historyManager.clearHistory();
        historyManager.renderHistoryList();
    }
}


/**
 * Created 7/9/2025 By Linus
 * Button mapping object
 * 
 * @type {Object.<string, Function>}
 * @property {Function} history-close - Handler for closing the history modal
 * @property {Function} history-clear - Handler for confirming history clearing action
 * @property {Function} history-open - Handler for opening the history modal
 */
HistoryManager.prototype.buttons = {
    'history-close': HistoryManager.prototype.closeHistoryModal,
    'history-clear': HistoryManager.prototype.confirmClearHistory,
    'history-open': HistoryManager.prototype.openHistoryModal,
};

/**
 * Created 7/9/2025 By Linus
 * Initializes event listeners for all history manager buttons.
 * 
 * @function initializeHistoryManagerButton
 */
function initializeHistoryManagerButton() {
    var historyButtons = document.querySelectorAll('[name^="history-"]');
    historyButtons.forEach(function(button) {
        button.addEventListener("click", function() {
            historyManager.buttons[button.getAttribute('name')].call(historyManager);
        });
    });
}
if (typeof module !== 'undefined' && module.exports) {
    module.exports = HistoryManager;
}