let display = document.getElementById("display");

function add(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

function calculate() {
    let parts = display.value.match(/^(\d+)([+\-*/])(\d+)$/);

    if (parts == null) {
        return;
    }

    let a = Number(parts[1]);
    let op = parts[2];
    let b = Number(parts[3]);

    if (op == "+") {
        display.value = a + b;
    }

    if (op == "-") {
        display.value = a - b;
    }

    if (op == "*") {
        display.value = a * b;
    }

    if (op == "/") {
        display.value = b == 0 ? "Error" : a / b;
    }
}