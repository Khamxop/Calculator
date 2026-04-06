const calculateDisplay = document.getElementById('Display'); // Select the display element
const inputButtons = document.querySelectorAll('button'); // Select all buttons with the class 'button'
const clearButton = document.querySelector('.clear-btn'); // Select the clear button

console.log(inputButtons); // Log the buttons to the console for debugging


const calculate = {
    '/': (firstNumber, secondNumber) => firstNumber / secondNumber, // Define division operation
    '*': (firstNumber, secondNumber) => firstNumber * secondNumber, // Define multiplication operation
    '+': (firstNumber, secondNumber) => firstNumber + secondNumber, // Define addition operation
    '-': (firstNumber, secondNumber) => firstNumber - secondNumber, // Define subtraction operation
    '=': (firstNumber, secondNumber) => secondNumber // Define equals operation to return the second number
};

let firstValue = 0; // Initialize variable to store the first value
let operatorValue = ''; // Initialize variable to store the operator
let awaitingNextValue = false; // Initialize variable to track if the calculator is waiting for the next value

function setNumberValue(number) {
    if (awaitingNextValue) {
        calculateDisplay.textContent = number;
        awaitingNextValue = false; // Reset the flag after setting the new number
    } else {
        calculateDisplay.textContent = calculateDisplay.textContent === '0' ? number : calculateDisplay.textContent + number; // Update the display with the new number
    }
    console.log(calculateDisplay.textContent); // Log the current display value for debugging
}

function calloperator(operator) {
    const currentValue = Number(calculateDisplay.textContent);
    if (operatorValue && awaitingNextValue) {
        operatorValue = operator; // Update the operator value
        return; // Exit the function to wait for the next value
    }
    if (!firstValue) { 
        firstValue = currentValue; 
    } else {
        const result = calculate[operatorValue](firstValue, currentValue); // Perform the calculation using the stored operator and values
        calculateDisplay.textContent = result;
        firstValue = result; // Update the first value with the result for potential further calculations
    }
    operatorValue = operator;
    awaitingNextValue = true;
    console.log(firstValue, operatorValue, awaitingNextValue);
}

function addDecimal(decimal) {
    if (awaitingNextValue) return; // If waiting for the next value, do not add a decimal
    if (!calculateDisplay.textContent.includes('.')) {
        calculateDisplay.textContent = `${calculateDisplay.textContent}${decimal}`; // Add the decimal to the display if it doesn't already contain one
    }
}



inputButtons.forEach((input) => {
    if (input.classList.length === 0) { // Exclude the clear button from this event listener
        input.addEventListener('click', () => setNumberValue(input.value));
    } else if (input.classList.contains('operator')) { // Add event listener for operator buttons
        input.addEventListener('click', () => { calloperator(input.value) });
    } else if (input.classList.contains('decimal')) { // Add event listener for decimal button
        input.addEventListener('click', () => { addDecimal(input.value) });
    }
});

function ResetAll() {
    firstValue = 0; // Reset the first value
    operatorValue = ''; // Reset the operator value
    awaitingNextValue = false; // Reset the flag for awaiting next value
    calculateDisplay.textContent = '0'; // Reset the display to '0'
    console.log("clear-btn"); // Log the clear action for debugging
}

clearButton.addEventListener('click', () => ResetAll()); // Add event listener to the clear button

