function add(a, b) {
    return a + b;
}
function subtract(a, b) {
    return a - b;
}
function multiply(a, b) {
    return a * b;
}
function divide(a, b) {

    if (b === 0) {
        return "ERROR!";
    }
    return a / b;
}


let a;
let operator;
let b;



function operate(a, operator, b) {
    if (operator === '+') {
        return add(a, b);
    }
    else if (operator === "-") {
        return subtract(a, b);
    }
    else if (operator === "*") {
        return multiply(a, b);
    }
    else if (operator === "/") {
        return divide(a, b);
    } else {
        return "Operatore non valido!"
    }
}

const display = document.querySelector(".display");
let currentNumber = '';



let firstOperand = null;
let currentOperator = null;
let shouldResetDisplay = false;

function setDisplay(value) {
    display.textContent = String(value);
}

const numberButtons = document.querySelectorAll(".number");

numberButtons.forEach(button => {
    button.addEventListener("click", () => {
        const digit = button.textContent.trim();



        if (shouldResetDisplay || display.textContent === "0") {
            setDisplay(digit)
            shouldResetDisplay = false;
        } else {
            setDisplay(display.textContent += digit);
        }
        currentNumber = display.textContent;
    })

});


const operatorButtons = document.querySelectorAll(".operator");

operatorButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        const op = btn.textContent.trim();
        firstOperand = parseFloat(display.textContent);

        currentOperator = op;

        shouldResetDisplay = true;
    })
})


const equalButton = document.querySelector(".equal");
equalButton.addEventListener("click", () => {
    if (currentOperator === null || firstOperand === null) return;
    const secondOperand = parseFloat(display.textContent);

    const result = operate(firstOperand, currentOperator, secondOperand);

    setDisplay(result);

    // Gestione errore (es. divisione per zero)
    if (result === "ERROR!") {
        firstOperand = null;
        currentOperator = null;
        shouldResetDisplay = true;
        return;
    }

    // Prepara per eventuali calcoli successivi col risultato
    firstOperand = parseFloat(result);
    currentOperator = null;
    shouldResetDisplay = true

})


const clearButton = document.querySelector(".clear");
clearButton.addEventListener("click",()=>{
    firstOperand= null;
    currentOperator= null;
    shouldResetDisplay= false;
    currentNumber="";
    setDisplay("0");
});
