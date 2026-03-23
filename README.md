# Javascript Variables and Functions activities
This repository containes four javascript activities focused on practicing functions, parameters, conditional logic and refactoring for reusability. 

## Activities Included
### Task 1: Flexible String Manipulation with Functions
In this activity I created function called 'formatFullName' that takes firstname and lastname as a parameters and returns the full name in the format of 'last name, first name'

The function also formats both names so the first letter is capitalized. To make the function more reliable, I added validation to check either name input is missing. If so, the function returns 'Invalid name input.'
### Task 2: Mathematical Operations with Multiple Parameters
For this, I created a function called 'calculateTotalCost' that takes 'price', 'quantity', and 'taxRate' as parameters. the function calculate the total item cost including the task using the required formula. I also added validation ensure that all inputs are numbers. if any input is invalid, the function returns "Invalid input."

### Task 3: Functions with Conditional Logic
In this activity I wrote a function called 'checkEligibility' that takes 'age' and 'isEmployed' as parameters. the function uses conditional logic to determine whether the person is eligible, conditionally eligible, or not eligible for a program based on the given rules

### Task 4: Refactoring for Reusability
In this activity I refactored the 'calculateTotalCost' function by adding an optional 'discount' parameter.
if discount is provided, it is subtracted from the ogiginal total before tax is applied. if no discount is given, the function works as before

## File structure
01-format-name.js
02-calculate-total-cost.js
03-conditional-eligibility-check.js
04-refactor-calculate-total-cost.js
README.md
Rflection.md
