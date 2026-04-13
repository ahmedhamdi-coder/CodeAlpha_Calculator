const display = document.getElementById("display");

function appendToDisplay(input) {
    display.value += input;
}

function clearDisplay() {
    display.value = "";
}

function calculate() {
    try {
        display.value = eval(display.value);
    } catch (error) {
        display.value = "Error";
    }
}

function percentage() {
    if (display.value === '') return;
    
    let val = parseFloat(display.value);
    if (!isNaN(val)) {
        display.value = String(val / 100);
    }
}

function toggleSign() {
    if (display.value === '' || display.value === '0') return;
    
    if (display.value.startsWith('-')) {
        display.value = display.value.slice(1);
    } else {
        display.value = '-' + display.value;
    }
}

function deleteLast() {
    if (display.value === '') return;
    
    display.value = display.value.slice(0, -1);
    
    if (display.value === '' || display.value === '-') {
        display.value = '';
    }
}