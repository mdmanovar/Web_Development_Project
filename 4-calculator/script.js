function calculate(operator) {

    let a = parseFloat(document.getElementById("num1").value);
    let b = parseFloat(document.getElementById("num2").value);

    let result;

    if (isNaN(a) || isNaN(b)) {
        result = "Enter both numbers";
    }
    else if (operator === "+") {
        result = a + b;
    }
    else if (operator === "-") {
        result = a - b;
    }
    else if (operator === "*") {
        result = a * b;
    }
    else if (operator === "/") {
        result = b === 0 ? "Cannot divide by zero" : a / b;
    }

    document.getElementById("result").innerText = result;
}
