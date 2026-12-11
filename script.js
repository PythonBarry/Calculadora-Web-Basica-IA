const display = document.getElementById("display");
const keys = document.querySelector(".keys");

let currentInput = "0";
let resetNext = false;

const operators = ["+", "-", "*", "/", "%"];

function updateDisplay() {
  display.value = currentInput;
}

function appendValue(val) {
  if (resetNext && !operators.includes(val)) {
    currentInput = "0";
    resetNext = false;
  } else if (resetNext && operators.includes(val)) {
    resetNext = false;
  }

  const lastChar = currentInput.slice(-1);

  if (operators.includes(val)) {
    if (operators.includes(lastChar)) {
      currentInput = currentInput.slice(0, -1) + val;
    } else {
      currentInput += val;
    }
    updateDisplay();
    return;
  }

  if (val === ".") {
    const parts = currentInput.split(/[+\-*/%]/);
    const currentNumber = parts[parts.length - 1];
    if (currentNumber.includes(".")) return;
  }

  if (currentInput === "0" && val !== ".") {
    currentInput = val;
  } else {
    currentInput += val;
  }

  updateDisplay();
}

function clearAll() {
  currentInput = "0";
  resetNext = false;
  updateDisplay();
}

function deleteLast() {
  if (resetNext) {
    clearAll();
    return;
  }
  currentInput = currentInput.length > 1 ? currentInput.slice(0, -1) : "0";
  updateDisplay();
}

function calculate() {
  try {
    const lastChar = currentInput.slice(-1);
    if (operators.includes(lastChar)) {
      currentInput = currentInput.slice(0, -1);
    }

    if (!/^[0-9+\-*/%.()\s]+$/.test(currentInput)) {
      throw new Error("Entrada inválida");
    }

    const result = Function(`"use strict"; return (${currentInput})`)();

    if (!Number.isFinite(result)) {
      currentInput = "Error";
    } else {
      currentInput = String(Number(result.toFixed(10)));
    }
  } catch {
    currentInput = "Error";
  }

  resetNext = true;
  updateDisplay();
}

keys.addEventListener("click", (event) => {
  const btn = event.target.closest("button");
  if (!btn) return;

  const action = btn.dataset.action;
  const value = btn.dataset.value;

  if (action === "clear") return clearAll();
  if (action === "delete") return deleteLast();
  if (action === "calculate") return calculate();
  if (value) appendValue(value);
});

document.addEventListener("keydown", (event) => {
  const key = event.key;

  if ((key >= "0" && key <= "9") || operators.includes(key) || key === ".") {
    appendValue(key);
  } else if (key === "Enter" || key === "=") {
    event.preventDefault();
    calculate();
  } else if (key === "Backspace") {
    deleteLast();
  } else if (key === "Escape" || key.toLowerCase() === "c") {
    clearAll();
  }
});