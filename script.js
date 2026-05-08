const display = document.querySelector("#display");
const buttons = document.querySelectorAll("button");

let firstNumber = "";
let operator = "";
let secondNumber = "";
let shouldResetDisplay = false;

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
    return "Nice try. You cannot divide by zero.";
  }

  return a / b;
}

function operate(selectedOperator, firstValue, secondValue) {
  const first = Number(firstValue);
  const second = Number(secondValue);

  if (selectedOperator === "+") return add(first, second);
  if (selectedOperator === "-") return subtract(first, second);
  if (selectedOperator === "*") return multiply(first, second);
  if (selectedOperator === "/") return divide(first, second);

  return second;
}

function roundResult(number) {
  if (typeof number === "string") return number;
  return Math.round(number * 100000000) / 100000000;
}

function updateDisplay(value) {
  display.textContent = value;
}

function clearCalculator() {
  firstNumber = "";
  operator = "";
  secondNumber = "";
  shouldResetDisplay = false;
  updateDisplay("0");
}

function inputNumber(number) {
  if (display.textContent === "0" || shouldResetDisplay) {
    updateDisplay(number);
    shouldResetDisplay = false;
  } else {
    updateDisplay(display.textContent + number);
  }
}

function inputDecimal() {
  if (shouldResetDisplay) {
    updateDisplay("0");
    shouldResetDisplay = false;
  }

  if (!display.textContent.includes(".")) {
    updateDisplay(display.textContent + ".");
  }
}

function chooseOperator(selectedOperator) {
  if (operator && shouldResetDisplay) {
    operator = selectedOperator;
    return;
  }

  if (!firstNumber) {
    firstNumber = display.textContent;
  } else if (operator) {
    secondNumber = display.textContent;
    const result = roundResult(operate(operator, firstNumber, secondNumber));

    updateDisplay(result);

    if (typeof result === "string") {
      firstNumber = "";
      operator = "";
      secondNumber = "";
      shouldResetDisplay = true;
      return;
    }

    firstNumber = result.toString();
  }

  operator = selectedOperator;
  shouldResetDisplay = true;
}

function calculate() {
  if (!operator || shouldResetDisplay) return;

  secondNumber = display.textContent;
  const result = roundResult(operate(operator, firstNumber, secondNumber));

  updateDisplay(result);

  firstNumber = "";
  operator = "";
  secondNumber = "";
  shouldResetDisplay = true;
}

function backspace() {
  if (shouldResetDisplay) return;

  if (display.textContent.length === 1) {
    updateDisplay("0");
  } else {
    updateDisplay(display.textContent.slice(0, -1));
  }
}

function handleButtonClick(button) {
  const action = button.dataset.action;
  const value = button.dataset.value;

  if (action === "number") inputNumber(value);
  if (action === "decimal") inputDecimal();
  if (action === "operator") chooseOperator(value);
  if (action === "equals") calculate();
  if (action === "clear") clearCalculator();
  if (action === "backspace") backspace();
}

buttons.forEach((button) => {
  button.addEventListener("click", () => handleButtonClick(button));
});

document.addEventListener("keydown", (event) => {
  if (event.key >= "0" && event.key <= "9") inputNumber(event.key);
  if (event.key === ".") inputDecimal();
  if (["+", "-", "*", "/"].includes(event.key)) chooseOperator(event.key);
  if (event.key === "Enter" || event.key === "=") calculate();
  if (event.key === "Backspace") backspace();
  if (event.key === "Escape") clearCalculator();
});