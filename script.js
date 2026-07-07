const display = document.getElementById("display");

function appendValue(value) {
    // If screen currently displays "Error", clear it before starting a new calculation
    if (display.value === "Error") {
        display.value = "";
    }
    
    // Prevent starting with consecutive math operators
    const lastChar = display.value.slice(-1);
    const operators = ["+", "-", "*", "/"];
    if (operators.includes(value) && (display.value === "" || operators.includes(lastChar))) {
        // Allow leading minus sign for negative numbers
        if (value === "-" && display.value === "") {
            display.value += value;
        }
        return;
    }
    
    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

function deleteLast() {
    if (display.value === "Error") {
        clearDisplay();
    } else {
        display.value = display.value.slice(0, -1);
    }
}

function calculate() {
    try {
        if (!display.value) return;
        
        let result = eval(display.value);
        
        if (result === Infinity || result === -Infinity || isNaN(result)) {
            display.value = "Error";
        } else {
            // Fix floating point errors (e.g., 0.1 + 0.2)
            display.value = parseFloat(Number(result).toPrecision(12)).toString();
        }
    } catch {
        display.value = "Error";
    }
}

// Add Keyboard Support for a premium native feel
document.addEventListener("keydown", (e) => {
    const key = e.key;
    if (key >= "0" && key <= "9" || key === ".") {
        appendValue(key);
    } else if (key === "+" || key === "-" || key === "*" || key === "/") {
        appendValue(key);
    } else if (key === "Enter" || key === "=") {
        e.preventDefault();
        calculate();
    } else if (key === "Backspace") {
        deleteLast();
    } else if (key === "Escape" || key.toLowerCase() === "c") {
        clearDisplay();
    }
});