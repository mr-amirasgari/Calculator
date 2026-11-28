let display = document.getElementById("display");

function add(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

function calculate() {
    let expression = display.value;

    if (!/^-?\d+(\.\d+)?([+\-*/]\d+(\.\d+)?)*$/.test(expression)) {
        return;
    }

    let parts = expression.match(/^-?\d+(\.\d+)?|\d+(\.\d+)?|[+\-*/]/g);

    // ضرب و تقسیم
    for (let i = 1; i < parts.length; i += 2) {

        let a = Number(parts[i - 1]);
        let op = parts[i];
        let b = Number(parts[i + 1]);

        if (op == "*") {
            parts.splice(i - 1, 3, a * b);
            i -= 2;
        }

        if (op == "/") {
            parts.splice(i - 1, 3, a / b);
            i -= 2;
        }
    }

    // جمع و تفریق
    let result = Number(parts[0]);

    for (let i = 1; i < parts.length; i += 2) {

        let op = parts[i];
        let b = Number(parts[i + 1]);

        if (op == "+") {
            result += b;
        }

        if (op == "-") {
            result -= b;
        }
    }

    display.value = isFinite(result) ? result : "Error";
}
