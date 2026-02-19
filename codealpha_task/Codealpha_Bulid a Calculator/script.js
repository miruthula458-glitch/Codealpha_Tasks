let screen = document.getElementById('screen');
let currentInput = '';
let operator = '';
let previousInput = '';

// Display value on screen
function appendToScreen(value) {
    // Prevent multiple operators in a row
    if (isOperator(value) && isOperator(currentInput.slice(-1))) {
        return;
    }
    
    // Prevent multiple decimal points
    if (value === '.' && currentInput.includes('.')) {
        return;
    }
    
    currentInput += value;
    screen.value = currentInput;
}

// Check if character is an operator
function isOperator(char) {
    return ['+', '-', '*', '/'].includes(char);
}

// Clear the screen
function clearScreen() {
    currentInput = '';
    previousInput = '';
    operator = '';
    screen.value = '';
}

// Delete last character
function deleteLast() {
    currentInput = currentInput.slice(0, -1);
    screen.value = currentInput;
}

// Calculate result
function calculate() {
    if (currentInput === '') return;
    
    try {
        // Replace × with * for calculation
        let expression = currentInput.replace(/×/g, '*');
        
        // Evaluate the expression safely
        let result = Function('"use strict"; return (' + expression + ')')();
        
        // Handle division by zero
        if (!isFinite(result)) {
            screen.value = 'Error';
            currentInput = '';
            return;
        }
        
        // Round to avoid floating point precision issues
        result = Math.round(result * 100000000) / 100000000;
        
        screen.value = result;
        currentInput = result.toString();
    } catch (error) {
        screen.value = 'Error';
        currentInput = '';
    }
}

// Keyboard support
document.addEventListener('keydown', function(event) {
    const key = event.key;
    
    // Numbers and decimal point
    if (/[0-9.]/.test(key)) {
        appendToScreen(key);
    }
    
    // Operators
    else if (key === '+') {
        appendToScreen('+');
    }
    else if (key === '-') {
        appendToScreen('-');
    }
    else if (key === '*') {
        appendToScreen('*');
    }
    else if (key === '/') {
        event.preventDefault(); // Prevent browser search
        appendToScreen('/');
    }
    
    // Enter or equals for calculation
    else if (key === 'Enter' || key === '=') {
        event.preventDefault();
        calculate();
    }
    
    // Escape or 'c' for clear
    else if (key === 'Escape' || key.toLowerCase() === 'c') {
        clearScreen();
    }
    
    // Backspace for delete
    else if (key === 'Backspace') {
        deleteLast();
    }
});

// Initialize with empty screen
clearScreen();