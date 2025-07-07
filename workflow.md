# Basic workflow for the calculator (prototype):

## How to perform 1 + 2 + 3:

    1. Input "1":
        - currentValue = "1"
        - accumulator = 0
        - waitingForOperand = false
    2. Press "+":
        - accumulator = 1 (moves currentValue to accumulator)
        - operator = "add"
        - waitingForOperand = true (ready for next number)
    3. Input "2":
        - waitingForOperand = true, replace currentValue
        - currentValue = "2"
        - waitingForOperand = false
    4. Press "+" again:
        - Calculator performs: accumulator (1) + currentValue (2) = 3
        - accumulator = 3
        - currentValue = "3" (shows result)
        - operator = "add" (new operation)
        - waitingForOperand = true
    5. Input "3":
        - currentValue = "3"
        - waitingForOperand = false
    6. Press "=":
        - Perform: accumulator (3) + currentValue (3) = 6
        - currentValue = "6"
        - accumulator = 6
        - operator = null (cleared)
