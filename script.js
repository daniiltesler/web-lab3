// поля для виразу та результату через DOM
var expressionInput = document.getElementById("expression");
var resultInput = document.getElementById("result");

// кнопки за класами та id
var numberButtons = document.querySelectorAll(".btn-num");
var operatorButtons = document.querySelectorAll(".btn-op");
var clearButton = document.getElementById("clear-btn");
var backButton = document.getElementById("back-btn");
var equalsButton = document.getElementById("equals-btn");

// Масив доступних операцій
var operators = ["+", "-", "*", "/"];

// Додавання цифри або десяткової крапки
function addNumber(value) {
    var currentText = expressionInput.value;
    var parts = currentText.split(/[+\-*/]/);
    var lastNumber = parts[parts.length - 1];

    // Перевіряємо, щоб в одному числі не було двох крапок
    if (value === ".") {
        if (lastNumber.includes(".")) {
            return;
        }
        // Якщо крапку натиснули на початку числа, додаємо 0 перед нею
        if (lastNumber === "") {
            expressionInput.value += "0.";
            resultInput.value = "";
            return;
        }
    }

    // Не даємо вводити зайві нулі на початку числа (наприклад, 05 або 00)
    if (lastNumber === "0" && value !== ".") {
        expressionInput.value = currentText.slice(0, -1) + value;
        resultInput.value = "";
        return;
    }

    expressionInput.value += value;
    resultInput.value = "";
}

// Додавання оператора (+, -, *, /)
function addOperator(operator) {
    var currentText = expressionInput.value;

    // На початку виразу дозволяємо тільки мінус (для від'ємного числа)
    if (currentText === "") {
        if (operator === "-") {
            expressionInput.value = "-";
        }
        return;
    }

    var lastChar = currentText[currentText.length - 1];

    // Якщо останній символ вже є оператором тоді замінюємо його на новий
    if (operators.includes(lastChar)) {
        if (currentText.length === 1 && currentText === "-") {
            return;
        }
        expressionInput.value = currentText.slice(0, -1) + operator;
    } else {
        expressionInput.value += operator;
    }

    resultInput.value = "";
}

// Обчислення сформованого виразу
function calculateResult() {
    var expression = expressionInput.value;

    if (expression === "") {
        return;
    }

    try {
        var answer = eval(expression);

        // Перевірка на ділення на нуль (finity) та помилку обчислень (NaN)
        if (!isFinite(answer) || isNaN(answer)) {
            resultInput.value = "Помилка";
            return;
        }

        // Округлення для уникнення похибки дробових чисел 0.1 + 0.2...
        answer = Math.round(answer * 100000000) / 100000000;
        resultInput.value = answer;
    } catch (error) {
        resultInput.value = "Помилка";
    }
}

// Повне очищення полів (AC)
function clearAll() {
    expressionInput.value = "";
    resultInput.value = "";
}

// Видалення останнього символу (⌫)
function deleteLast() {
    expressionInput.value = expressionInput.value.slice(0, -1);
    resultInput.value = "";
}

// Обробники натискань для кнопок цифр і крапки
for (var i = 0; i < numberButtons.length; i++) {
    numberButtons[i].addEventListener("click", function() {
        addNumber(this.value);
    });
}

// Обробники натискань для кнопок операцій
for (var j = 0; j < operatorButtons.length; j++) {
    operatorButtons[j].addEventListener("click", function() {
        addOperator(this.value);
    });
}

// Обробники для керуючих кнопок
equalsButton.addEventListener("click", calculateResult);
clearButton.addEventListener("click", clearAll);
backButton.addEventListener("click", deleteLast);