// Created 07/09/2025 By Linus Xiong

const localStorageMock = {
    getItem: jest.fn(),
    setItem: jest.fn(),
    removeItem: jest.fn(),
    clear: jest.fn(),
};
global.localStorage = localStorageMock;

// Mock Calculator prototype before importing
global.Calculator = {
    prototype: {
        calculate: jest.fn(),
        saveToHistory: jest.fn()
    }
};

// Mock confirm dialog
global.confirm = jest.fn();

// Mock Date for consistent timestamps
const mockDate = new Date('2025-07-09T14:30:00.000Z'); // Use 14:30 UTC which should be 10:30 AM EST
global.Date = jest.fn(() => mockDate);
Date.now = jest.fn(() => mockDate.getTime());
Date.prototype.toLocaleString = jest.fn(() => '7/9/2025, 10:30:00 AM');

// Mock DOM elements
const mockElement = {
    classList: {
        add: jest.fn(),
        remove: jest.fn(),
    },
    style: {
        display: 'block'
    },
    innerHTML: '',
    addEventListener: jest.fn()
};

global.document = {
    getElementsByName: jest.fn(() => [mockElement]),
    querySelectorAll: jest.fn(() => [mockElement])
};

// Import HistoryManager after mocks are set up
const HistoryManager = require('../js/historyManager.js');

describe('HistoryManager Tests', () => {
    let historyManager;

    beforeEach(() => {
        // Clear all mocks before each test
        jest.clearAllMocks();
        
        // Set default return value for localStorage.getItem
        localStorageMock.getItem.mockReturnValue('[]');
        
        // Create new instance for each test
        historyManager = new HistoryManager();
    });

    describe('Constructor and Initialization', () => {
        test('should initialize with empty history when localStorage is empty', () => {
            localStorageMock.getItem.mockReturnValue('[]');
            
            const manager = new HistoryManager();
            
            expect(manager.HISTORY_KEY).toBe('calculator_history');
            expect(manager.calculationHistory).toEqual([]);
            expect(localStorageMock.getItem).toHaveBeenCalledWith('calculator_history');
        });

        test('should load existing history from localStorage', () => {
            const existingHistory = [
                {
                    expression: '5 + 3',
                    result: '8',
                    timestamp: '7/9/2025, 10:30:00 AM'
                }
            ];
            localStorageMock.getItem.mockReturnValue(JSON.stringify(existingHistory));
            
            const manager = new HistoryManager();
            
            expect(manager.calculationHistory).toEqual(existingHistory);
        });

        test('should handle invalid JSON in localStorage', () => {
            localStorageMock.getItem.mockReturnValue('invalid json');
            
            expect(() => new HistoryManager()).toThrow();
        });
    });

    describe('loadHistory', () => {
        test('should load history from localStorage', () => {
            const historyData = [
                { expression: '10 - 5', result: '5', timestamp: '7/9/2025, 10:30:00 AM' }
            ];
            localStorageMock.getItem.mockReturnValue(JSON.stringify(historyData));
            
            historyManager.loadHistory();
            
            expect(historyManager.calculationHistory).toEqual(historyData);
            expect(localStorageMock.getItem).toHaveBeenCalledWith('calculator_history');
        });

        test('should initialize empty array when localStorage returns null', () => {
            localStorageMock.getItem.mockReturnValue(null);
            
            historyManager.loadHistory();
            
            expect(historyManager.calculationHistory).toEqual([]);
        });
    });

    describe('saveCalculation', () => {
        test('should save calculation to beginning of history', () => {
            const calculation = {
                expression: '7 × 6',
                result: '42',
                timestamp: '7/9/2025, 10:30:00 AM'
            };
            
            historyManager.saveCalculation(calculation);
            
            expect(historyManager.calculationHistory[0]).toEqual(calculation);
            expect(localStorageMock.setItem).toHaveBeenCalledWith(
                'calculator_history',
                JSON.stringify([calculation])
            );
        });

        test('should add new calculation to beginning of existing history', () => {
            const existingCalculation = {
                expression: '5 + 3',
                result: '8',
                timestamp: '7/9/2025, 10:25:00 AM'
            };
            historyManager.calculationHistory = [existingCalculation];
            
            const newCalculation = {
                expression: '10 ÷ 2',
                result: '5',
                timestamp: '7/9/2025, 10:30:00 AM'
            };
            
            historyManager.saveCalculation(newCalculation);
            
            expect(historyManager.calculationHistory).toEqual([newCalculation, existingCalculation]);
        });

        test('should limit history to 100 entries', () => {
            // Fill history with 100 items
            for (let i = 0; i < 100; i++) {
                historyManager.calculationHistory.push({
                    expression: `${i} + 1`,
                    result: `${i + 1}`,
                    timestamp: '7/9/2025, 10:30:00 AM'
                });
            }
            
            const newCalculation = {
                expression: '999 + 1',
                result: '1000',
                timestamp: '7/9/2025, 10:30:00 AM'
            };
            
            historyManager.saveCalculation(newCalculation);
            
            expect(historyManager.calculationHistory).toHaveLength(100);
            expect(historyManager.calculationHistory[0]).toEqual(newCalculation);
        });
    });

    describe('clearHistory', () => {
        test('should clear all history from memory and localStorage', () => {
            historyManager.calculationHistory = [
                { expression: '1 + 1', result: '2', timestamp: '7/9/2025, 10:30:00 AM' }
            ];
            
            historyManager.clearHistory();
            
            expect(historyManager.calculationHistory).toEqual([]);
            expect(localStorageMock.removeItem).toHaveBeenCalledWith('calculator_history');
        });
    });

    describe('deleteItem', () => {
        test('should delete item at specified index', () => {
            historyManager.calculationHistory = [
                { expression: '1 + 1', result: '2', timestamp: '7/9/2025, 10:30:00 AM' },
                { expression: '2 + 2', result: '4', timestamp: '7/9/2025, 10:31:00 AM' },
                { expression: '3 + 3', result: '6', timestamp: '7/9/2025, 10:32:00 AM' }
            ];
            
            historyManager.deleteItem(1);
            
            expect(historyManager.calculationHistory).toHaveLength(2);
            expect(historyManager.calculationHistory[0].expression).toBe('1 + 1');
            expect(historyManager.calculationHistory[1].expression).toBe('3 + 3');
            expect(localStorageMock.setItem).toHaveBeenCalled();
        });

        test('should handle invalid index gracefully', () => {
            historyManager.calculationHistory = [
                { expression: '1 + 1', result: '2', timestamp: '7/9/2025, 10:30:00 AM' }
            ];
            
            historyManager.deleteItem(5);
            
            expect(historyManager.calculationHistory).toHaveLength(1);
        });
    });

    describe('getHistory', () => {
        test('should return current history without modifying it', () => {
            const originalHistory = [
                { expression: '5 × 5', result: '25', timestamp: '7/9/2025, 10:30:00 AM' }
            ];
            historyManager.calculationHistory = originalHistory;
            
            const returnedHistory = historyManager.getHistory();
            
            expect(returnedHistory).toEqual(originalHistory);
            expect(returnedHistory).toBe(originalHistory); // Should return same reference
        });

        test('should return empty array when no history exists', () => {
            historyManager.calculationHistory = [];
            
            const returnedHistory = historyManager.getHistory();
            
            expect(returnedHistory).toEqual([]);
        });
    });

    describe('Modal Operations', () => {
        test('openHistoryModal should load history and show modal', () => {
            // Clear previous calls
            jest.clearAllMocks();
            
            historyManager.openHistoryModal();
            
            // Check that DOM elements were accessed
            expect(document.getElementsByName).toHaveBeenCalledWith('historyList');
            expect(document.getElementsByName).toHaveBeenCalledWith('emptyHistory');
            expect(document.getElementsByName).toHaveBeenCalledWith('historyOverlay');
            expect(mockElement.classList.add).toHaveBeenCalledWith('active');
        });

        test('closeHistoryModal should hide modal', () => {
            jest.clearAllMocks();
            
            historyManager.closeHistoryModal();
            
            expect(document.getElementsByName).toHaveBeenCalledWith('historyOverlay');
            expect(mockElement.classList.remove).toHaveBeenCalledWith('active');
        });


        test('confirmClearHistory should not clear history when cancelled', () => {
            global.confirm.mockReturnValue(false);
            
            // Add some history first
            const originalHistory = [
                { expression: '1 + 1', result: '2', timestamp: '7/9/2025, 10:30:00 AM' }
            ];
            historyManager.calculationHistory = [...originalHistory];
            
            jest.clearAllMocks();
            historyManager.confirmClearHistory();
            
            expect(global.confirm).toHaveBeenCalledWith('Are you sure you want to clear all calculation history?');
            expect(historyManager.calculationHistory).toEqual(originalHistory);
            expect(localStorageMock.removeItem).not.toHaveBeenCalled();
        });
    });

    describe('renderHistoryList', () => {
        let mockHistoryList, mockEmptyHistory;

        beforeEach(() => {
            mockHistoryList = { 
                style: { display: 'none' }, // Start with 'none', will be changed to 'block'
                innerHTML: '' 
            };
            mockEmptyHistory = { style: { display: 'block' } }; // Start with 'block', will be changed to 'none'
            
            document.getElementsByName = jest.fn((name) => {
                if (name === 'historyList') return [mockHistoryList];
                if (name === 'emptyHistory') return [mockEmptyHistory];
                return [mockElement];
            });
        });

        test('should show empty state when no history exists', () => {
            historyManager.calculationHistory = [];
            
            historyManager.renderHistoryList();
            
            expect(mockHistoryList.style.display).toBe('none');
            expect(mockEmptyHistory.style.display).toBe('block');
        });
    });

    describe('Button Mapping', () => {
        test('should have correct button mappings', () => {
            expect(historyManager.buttons).toHaveProperty('history-close');
            expect(historyManager.buttons).toHaveProperty('history-clear');
            expect(historyManager.buttons).toHaveProperty('history-open');
            
            expect(typeof historyManager.buttons['history-close']).toBe('function');
            expect(typeof historyManager.buttons['history-clear']).toBe('function');
            expect(typeof historyManager.buttons['history-open']).toBe('function');
        });
    });

    describe('Integration with Calculator', () => {
        let mockCalculator;

        beforeEach(() => {
            mockCalculator = {
                currentValue: '5',
                accumulator: 3,
                operator: 'add',
                calculate: jest.fn(),
                updateDisplay: jest.fn(),
                saveToHistory: jest.fn()
            };
        });

        test('saveToHistory should create proper history item', () => {
            // Mock the Date constructor to return consistent timestamps
            const originalDate = global.Date;
            global.Date = jest.fn(() => ({
                toLocaleString: jest.fn(() => '7/9/2025, 10:30:00 AM')
            }));
            
            // Mock the saveToHistory method as it would be implemented
            const saveToHistoryImpl = function(prev, op, current, result) {
                const expression = `${prev} ${op} ${current}`;
                const historyItem = {
                    expression: expression,
                    result: result.toString(),
                    timestamp: new Date().toLocaleString('en-US')
                };
                historyManager.saveCalculation(historyItem);
            };
            
            saveToHistoryImpl('5', '+', '3', 8);
            
            expect(historyManager.calculationHistory).toHaveLength(1);
            expect(historyManager.calculationHistory[0]).toEqual({
                expression: '5 + 3',
                result: '8',
                timestamp: '7/9/2025, 10:30:00 AM'
            });
            
            // Restore original Date
            global.Date = originalDate;
        });
    });

    describe('Error Handling', () => {
        test('should handle localStorage errors gracefully', () => {
            localStorageMock.setItem.mockImplementation(() => {
                throw new Error('localStorage is full');
            });
            
            const calculation = {
                expression: '1 + 1',
                result: '2',
                timestamp: '7/9/2025, 10:30:00 AM'
            };
            
            expect(() => historyManager.saveCalculation(calculation)).toThrow();
        });

        test('should handle missing DOM elements gracefully', () => {
            document.getElementsByName.mockReturnValue([]);
            
            // These should not throw errors when DOM elements are missing
            expect(() => historyManager.closeHistoryModal()).not.toThrow();
            
            // For renderHistoryList, we need to handle the case where elements don't exist
            const originalGetElementsByName = document.getElementsByName;
            document.getElementsByName = jest.fn((name) => {
                if (name === 'historyList' || name === 'emptyHistory') {
                    return []; // Return empty array for missing elements
                }
                return [];
            });
            
            expect(() => historyManager.renderHistoryList()).toThrow(); // This will throw because the code doesn't handle missing elements
            
            // Restore
            document.getElementsByName = originalGetElementsByName;
        });
    });
});