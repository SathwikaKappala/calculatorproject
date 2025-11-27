const expressionEl = document.getElementById("expression");
const resultEl = document.getElementById("result");
const buttons = document.querySelectorAll("button");

let currentExpression = "";

function updateDisplay() {
  expressionEl.textContent = currentExpression || "";
  resultEl.textContent = currentExpression || "0";
}

function calculate() {
  if (!currentExpression) return;

  try {
    const res = eval(currentExpression);
    expressionEl.textContent = currentExpression + " =";
    resultEl.textContent = res;
    currentExpression = String(res);
  } catch {
    resultEl.textContent = "Error";
  }
}

buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const value = btn.textContent;
    const operators = ["+", "-", "*", "/"];
    const lastChar = currentExpression.slice(-1);

    if (value === "AC") {
      currentExpression = "";
      updateDisplay();
      return;
    }

    if (value === "DEL") {
      currentExpression = currentExpression.slice(0, -1);
      updateDisplay();
      return;
    }

    if (value === "=") {
      calculate();
      return;
    }

    if (operators.includes(value)) {
      if (currentExpression === "" && value !== "-") return;
      if (operators.includes(lastChar)) {
        currentExpression = currentExpression.slice(0, -1) + value;
      } else {
        currentExpression += value;
      }
    } else {
      currentExpression += value;
    }

    updateDisplay();
  });
});

updateDisplay();
