Practical - 4 script.js





function getNumbers() {
    const a = parseFloat(document.getElementById("num1").value);
    const b = parseFloat(document.getElementById("num2").value);
    return [a, b];
}

function showResult(text) {
    document.getElementById("result").textContent = "Result: " + text;
}

function add(a, b) { return a + b; }
function subtract(a, b) { return a - b; }
function multiply(a, b) { return a * b; }
function divide(a, b) {
    if (b === 0) {
        return "Cannot divide by zero";
    }
    return a / b;
}

function calculate(operation) {
    const [a, b] = getNumbers();
    if (isNaN(a) || isNaN(b)) {
        showResult("Please enter both numbers");
        return;
    }
    showResult(operation(a, b));
}

document.getElementById("add").addEventListener("click", () => calculate(add));
document.getElementById("sub").addEventListener("click", () => calculate(subtract));
document.getElementById("mul").addEventListener("click", () => calculate(multiply));
document.getElementById("div").addEventListener("click", () => calculate(divide));
