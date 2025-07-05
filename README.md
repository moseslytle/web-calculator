# Project-5-Ruby-No-Fails

# Description
 This website provides a functional, web-based calculator. It processes basic arithmetic operations (e.g. +, -, /, *), stores a number in memory, and clears display or memory. The design is based on a standard calculator and is implemented through the use of validated HTML, CSS stylesheets, and JavaScript.

# Managers
Overall Project Manager: Linus Xiong  
Meeting Manager: Paulina Salazar

# Use Cases

## Use Case 1: Perform calculations between two numbers
**Use Case Number:** 1  
**Use Case Name:** Perform calculations between two numbers  
**Application:** Calculator  
**Description:** The system allows users to perform basic arithmetic operations (addition, subtraction, multiplication, division) between two numbers and displays the result on the screen.  

**Actors:**  
- Primary: User

**Stakeholders:**  
- User: Wants to perform accurate mathematical calculations quickly and easily.

**Preconditions:**  
- The calculator application is running and operational.
- The display screen is functional and ready to show input and output.
- The user has access to the calculator interface.

**Trigger:**  
- User enters two numbers and selects an arithmetic operator.

**Basic Flow:**  
1. User enters the first number using the calculator interface.
2. User selects an arithmetic operator (+, -, ×, ÷).
3. User enters the second number.
4. User confirms the calculation (e.g., by pressing equals button).
5. System processes the arithmetic operation.
6. System displays the calculated result on the screen.
7. User views the result.

**Alternative Paths:**  
- A1: Division by zero - If user attempts to divide by zero, system displays error message instead of result.
- A2: Invalid input - If user enters non-numeric characters, system prompts for valid numeric input.
- A3: Overflow error - If calculation result exceeds display capacity, system shows error or scientific notation

---

## Use Case 2: Use memory functionality
**Use Case Number:** 2  
**Use Case Name:** Store, recall, or clear memory  
**Application:** Memory support functionality  
**Description:** The user uses memory buttons (M+, MR, MC) to store a number in memory, recall the stored number, or clear it.  

**Actors:**  
- Primary: User

**Stakeholders:**  
- User: Wants to temporarily save and reuse the values without re-entering.

**Preconditions:**  
- The calculator application is running and operational.
- The memory-related buttons are accessible and functional.

**Trigger:**  
- User presses memory-related button (M+, MR, or MC).

**Basic Flow:**  
1. User presses M+ → Current display value is stored in memory.
2. User presses MR → Memory value is retrieved and shown on display.
3. User presses MC → Memory is cleared.

**Alternative Paths:**  
- A1: MR or MC pressed when memory is empty → No change to display.

---

## Use Case 3: Clear display
**Use Case Number:** 3  
**Use Case Name:** Clear display  
**Application:** Calculator  
**Description:** The system allows users to clear the current entry displayed on the calculator screen by pressing the C (Clear) button, which resets the display to show zero.  

**Actors:**  
- Primary: User

**Stakeholders:**  
- User: Wants to reset the calculator display to start fresh calculations or correct input errors.

**Preconditions:**  
- The calculator application is running and operational.
- The display screen is showing some content (numbers, results, or error messages).
- The C (Clear) button is functional and accessible.

**Trigger:**  
- User presses the C (Clear) button.

**Basic Flow:**  
1. User identifies the need to clear the current display.
2. User presses the C (Clear) button.
3. System clears all current entries and calculations from memory.
4. System resets the display to show "0".
5. Calculator is ready for new input.

**Alternative Paths:**  
  - A1: Multiple clear presses - If user presses C button multiple times, system maintains display at "0" without any adverse effects.
  - A2: Clear during calculation - If user presses C while in the middle of entering a calculation, system cancels the entire operation and resets to "0".

---

## Use Case 4: User enters numbers
**Use Case Number:** 4  
**Use Case Name:** User enters numbers  
**Application:** Calculator  
**Description:** As the user presses number buttons (0–9), the calculator updates the display with the current number string.  

**Actors:**  
- Primary: User

**Stakeholders:**  
- User: Wants to input numerical values accurately and see immediate feedback on the display.

**Preconditions:**  
- The calculator application is running and operational.
- The display screen is functional and ready to show input.
- Number buttons (0-9) are accessible and working properly.
- Calculator is in a state ready to accept number input.

**Trigger:**  
- User presses any digit button.

**Basic Flow:**  
1. User presses a number button on the calculator.
2. System receives the number input.
3. System updates the display to show the entered digit.
4. If user continues entering additional digits, system appends each new digit to the display.
5. Display shows the complete string of numbers as entered by the user.
6. Calculator maintains the entered number for potential operations.

**Alternative Paths:**  
- A1: Leading zeros - If user enters leading zeros, system may either display them or suppress them based on calculator design.
- A2: Maximum digit limit - If user enters more digits than display capacity, system either stops accepting input or shows error message.
- A3: Decimal point entry - If calculator supports decimal numbers and user enters decimal point, system handles it as part of the number string.

---

## Use Case 5: Operator selected without number input
**Use Case Number:** 5  
**Use Case Name:** Operator selected without number input  
**Application:** Calculator  
**Description:** The system handles the scenario when a user selects an arithmetic operator without having entered any numbers to operate on, maintaining the current display state without performing any operations.  

**Actors:**  
- Primary: User

**Stakeholders:**  
- User: Expects predictable behavior when making input errors or testing calculator functionality.

**Preconditions:**  
- The calculator application is running and operational.
- The display shows initial state (typically "0") or previous result.- No numbers have been entered for the current operation.
- Operator buttons are functional and accessible.

**Trigger:**  
- User selects an arithmetic operator (+, -, ×, ÷) without having entered any numbers.

**Basic Flow:**  
1. User attempts to select an arithmetic operator without prior number input.
2. System detects that no operand is available for the operation.
3. System ignores the operator selection.
4. Display remains unchanged, showing the current content.
5. Calculator remains ready for valid input.

**Alternative Paths:**  
- A1: Multiple operator presses - If user presses multiple operators consecutively, system continues to ignore all operator inputs until a number is entered.
- A2: Operator after clear - If user presses an operator immediately after clearing the display, system maintains "0" on display and waits for number input.

---

# UML Diagram  
![UML Diagram](img/UML-Diagram.png)

---

# Preliminary GUI  
![Calculator GUI](img/Calculator-design.png)

---

# Meeting Reports

## Meeting 1 Report

**Date:** July 2, 2025  
**Duration:** ~1 Hour  
**Location:** Dreese Laboratories  
**Attendance:** All present  

---
###  Meeting Goals
- Align on overall project objectives, timeline, features, and scope.
- Declare work allocation for Sprint 1 and generalized responsibilities for all sprints.
- Define personal goals and expectations.
- Get to know new teammate.
- Schedule next meeting and discuss overall schedule.

---

### Personal Goals

- **Moses:**  
  - Pitch idea for preliminary calculator GUI.
  - Connect our lecture material to the logic of the project.
  - Plan the sprint schedule along with its allocated tasks.

- **Linus:**  
  - Write down the possible edge-cases for the calculator.
  - Share design resources to inspire our implementation.
  - Gain a better understanding on how calculators process and store digits.

- **Paulina:**  
  - Comprehend how to use event handling and DOM to implement the calculator.
  - Understand how to write non-brittle code.
  - Identify one area I can personally improve on for this project.

- **Joshua:**  
  - Research a calculator’s memory operations (e.g. MS, MR, M+).
  - Walk teammates through a UML diagram idea.
  - Explain to teammates how our calculator will come together with various functions.

---

### Discussion Summary

- The team agreed to a sprint schedule and the tasks that will be tackled each sprint.
- Moses drew a basic design layout for the calculator.
- Agreed to broad goals of the implementation of each calculator element.
- Each team member picked out their focus area for Sprint 1.
- Discussed minimum standards for functionality for Sprint 1 deliverables.

---

### Next Meeting

**Date:** July 6, 2025  
**Time:** 7:00 PM EST  
**Agenda:**  
- Discuss our first sprint contributions.
- Prepare for standup code review with team over Zoom.
- Outline Sprint 2 tasks in greater detail and begin.
- Conduct standup and successfully present our functional calculator.

---

# Contributions

- **Moses**
  - Digit input functions
  - Display update with digits

- **Linus**
  - Storage of user's calculations
  - CSS calculator interface
  - Division operator logic

- **Joshua**
  - CSS Stylesheet using Grid
  - Core operator logics: +, -, *

- **Paulina**
  - Memory operators functionality
  - Base calculator function

---

# Sprint #1

## Sprint Goal:
Create a functional, minimal calculator that supports basic number input, arithmetic operations, display the input and result, and basic memory functionality. Little or minimal focus on UI polish, prioritizing functionality first.

## Planned Functionality:
- Digit input via num pad buttons 0-9
- Display current input
- Display result
- Basic operations of +, -, *, /
- Equal button to compute the result
- Clear button to clear display
- Memory buttons M+, MR, MC

## Team To-do List:
- Set up the file structure 
- Implement input handling
- Create display and corresponding logic
- Add basic operators functionality
- Implement = calculation of input
- Add clear functionality to clear the display
- Minimal HTML + CSS layout to support testing
- Basic test suite for all logic implemented by team

## Team Member Work Allocation:
- **Moses**
  - Number Pad Input & Display Updates
  - Tasked with updating display on num hit
  - Parse strings into numbers
  - Make sure display shows results correctly

- **Linus**
  - Record the user’s calculation history into browser local storage
  - Implement minimal HTML and CSS to facilitate testing of calculation functions
  - Complete the JavaScript coding for the basic logic of division ÷

- **Paulina**
  - Implement memory operators (MC, MR, MS, M+, M-)
  - Write base calculator function to bring everything together and manage the state of operations and display

- **Joshua**
  - Do the core evaluator logic for the binary operation (+, -, ×)
  - Implement basic style sheet for grid layout and correct display

## Deliverables for Sprint #1
- **Moses**
  - Working JavaScript function(s) to handle the number input
  - Event listeners that are connected to all number buttons
  - A live updating of the calculator display based on the order of the numbers that were hit
  - Clean, readable, documented, and efficient code

- **Linus**
  - Able to record the user’s calculation history into browser local storage
  - A minimal HTML CSS interface that can be displayed normally 
  - Basic logic of division able to work

- **Paulina**
  - Memory operators that store, recall, add input, and remove input from memory.
  - Calculator function that will initiate the calculator and call functions.

- **Joshua**
  - The evaluator.js for handle the expression with binary operation
  - A css style sheet using grid layout for the correct display
  - Relate the DOM with the operation

# Sprint #2

# Continue sprints
