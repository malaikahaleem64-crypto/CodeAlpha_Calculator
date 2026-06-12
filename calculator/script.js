const display = document.querySelector('.display');
const buttons = document.querySelectorAll('.btn');

let currentExpression = '';
let resultDisplayed = false;

function updateDisplay() {
    display.textContent = currentExpression || '0';
}

function appendValue(value) {
    if (resultDisplayed) {
        currentExpression = '';
        resultDisplayed = false;
    }
    
    if (currentExpression === '0' && value !== '.') {
        currentExpression = value;
    } else {
        currentExpression += value;
    }
    updateDisplay();
}

function calculate() {
    try {
        let expression = currentExpression.replace(/×/g, '*');
        let result = eval(expression);
        
        if (result === Infinity || isNaN(result)) {
            alert("0 se divide nahi hota");
            clearAll();
            return;
        }
        
        display.textContent = `${currentExpression} = ${result}`;
        currentExpression = result.toString();
        resultDisplayed = true;
    } catch {
        alert("Galat expression");
        clearAll();
    }
}

function clearAll() {
    currentExpression = '';
    resultDisplayed = false;
    updateDisplay();
}

function deleteLast() {
    if (resultDisplayed) {
        clearAll();
        return;
    }
    currentExpression = currentExpression.slice(0, -1);
    updateDisplay();
}

buttons.forEach(button => {
    button.addEventListener('click', () => {
        const value = button.textContent;
        
        if (!isNaN(value) || value === '00' || value === '.') {
            appendValue(value);
        } else if (value === 'AC') {
            clearAll();
        } else if (value === 'DEL') {
            deleteLast();
        } else if (value === '=') {
            calculate();
        } else {
            appendValue(value);
        }
    });
});

updateDisplay();