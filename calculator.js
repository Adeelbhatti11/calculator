// Get the input/display element where the result or current expression will be shown
const display = document.getElementById('display');

// Select all calculator buttons with class "button" (numbers, operators, C, =)
const buttons = document.querySelectorAll('.button');

// Variable to keep track of the user's input (expression)
let currentInput = '';

// Loop through each button and add a click event listener
buttons.forEach(button => {
  button.addEventListener('click', () => {
    // Get the text/content of the clicked button (e.g., "1", "+", "C", "=")
    const value = button.textContent;

    // If the button is "C", clear the input
    if (value === 'C') {
      currentInput = '';
    } 
    // If the button is "=", evaluate the expression
    else if (value === '=') {
      try {
        // Evaluate the current expression using eval and convert the result to string
        currentInput = eval(currentInput).toString();
      } catch {
        // If there's any error in the expression, show "Error"
        currentInput = 'Error';
      }
    } 
    // For number or operator buttons, add the value to the current input
    else {
      currentInput += value;
    }

    // Update the display with the current input or result
    display.value = currentInput;
  });
});
