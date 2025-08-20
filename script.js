const display = document.getElementById("display");

let memory = 0;
let isOn = true;

// Update display
function updateDisplay(value) {
    if (!isOn) return;
    if (display.value === "0" && value !== ".") {
        display.value = value;
    } else {
        display.value += value;
    }
}

// Clear display
function clearDisplay() {
    if (isOn) display.value = "0";
}

// Calculate
function calculate() {
    if (!isOn) return;
    try {
        display.value = eval(display.value.replace("x", "*").replace("÷", "/"));
    } catch {
        display.value = "Error";
    }
}

// ON/OFF
function turnOn() {
    isOn = true;
    display.value = "0";
}
function turnOff() {
    isOn = false;
    display.value = "";
}

// Memory
function memoryAdd() {
    if (isOn) memory = eval(display.value) || 0;
}
function memoryRecall() {
    if (isOn) display.value = memory.toString();
}
function memoryClear() {
    if (isOn) memory = 0;
}

// Handle clicks
document.querySelectorAll("button").forEach(btn => {
    btn.addEventListener("click", () => {
        const value = btn.innerText;

        if (value === "ON") turnOn();
        else if (value === "OFF") turnOff();
        else if (!isOn) return;

        else if (!isNaN(value) || value === ".") {
            updateDisplay(value);
        } 
        else if (["+", "-", "x", "÷", "%"].includes(value)) {
            updateDisplay(value);
        } 
        else if (value === "=") {
            calculate();
        } 
        else if (value === "CE") {
            clearDisplay();
        } 
        else if (value === "M+") {
            memoryAdd();
        } 
        else if (value === "MR") {
            memoryRecall();
        } 
        else if (value === "MC") {
            memoryClear();
        }
    });
});
