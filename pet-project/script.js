const btn1 = document.getElementById('btn1')
const collapse = document.getElementById('hidden-text')

const resultElement = document.getElementById('result')
const input1 = document.getElementById('input1')
const input2 = document.getElementById('input2')
const plusBtn = document.getElementById('plus')
const minusBtn = document.getElementById('minus')
const multiplicationBtn = document.getElementById('multiplication')
const divisionBtn = document.getElementById('division')
const submitBtn = document.getElementById('submit')
let action = '+'

plusBtn.onclick = function () {
    action = '+'
}

minusBtn.onclick = function () {
    action = '-'
}

multiplicationBtn.onclick = function () {
    action = '*'
}

divisionBtn.onclick = function () {
    action = '/'
}

function resultColor (result) {
    if (result < 0) {
        resultElement.style.color = 'red'
    } else {
        resultElement.style.color = 'green'
    }
    resultElement.textContent = result
}

function computeAction (inp1, inp2, actionSym) {
    const num1 = Number(inp1.value)
    const num2 = Number(inp2.value)

    if (actionSym == '+') {
        return num1 + num2
    } else if (actionSym == '-') {
        return num1 - num2
    } else if (actionSym == '*') {
        return num1 * num2
    } else if (actionSym == '/') {
        return num1 / num2
    }
}

submitBtn.onclick = function () {
    const result = computeAction(input1, input2, action)
    resultColor(result)
}


btn1.addEventListener('click', function() {
    collapse.classList.toggle('visible');
    if (collapse.classList.contains('visible')) {
        btn1.textContent = 'Hide text'
    } else {
        btn1.textContent = 'Show text' 
    }
});