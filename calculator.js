let currentInput = '0';
let previousInput = '';
let operator = null;
let shouldResetScreen = false;

const currentEl = document.getElementById('current');
const previousEl = document.getElementById('previous');

function updateDisplay() {
  currentEl.textContent = currentInput;
  previousEl.textContent = previousInput;
}

function appendNumber(number) {
  if (currentInput === '0' || shouldResetScreen) {
    currentInput = '';
    shouldResetScreen = false;
  }
  if (number === '.' && currentInput.includes('.')) return;
  currentInput += number;
  updateDisplay();
}

function appendOperator(op) {
  if (currentInput === '') return;
  if (previousInput !== '') {
    calculate();
  }
  operator = op;
  previousInput = `${currentInput} ${op}`;
  shouldResetScreen = true;
  updateDisplay();
}

function calculate() {
  if (operator === null || shouldResetScreen) return;
  const prev = parseFloat(previousInput);
  const current = parseFloat(currentInput);
  let result = 0;

  if (isNaN(prev) || isNaN(current)) return;

  switch (operator) {
    case '+':
      result = prev + current;
      break;
    case '-':
      result = prev - current;
      break;
    case '×':
      result = prev * current;
      break;
    case '÷':
      if (current === 0) {
        alert("0 se divide nahi kar sakte!");
        clearAll();
        return;
      }
      result = prev / current;
      break;
    case '%':
      result = prev % current;
      break;
    default:
      return;
  }

  currentInput = result.toString();
  operator = null;
  previousInput = '';
  shouldResetScreen = true;
  updateDisplay();
}

function clearAll() {
  currentInput = '0';
  previousInput = '';
  operator = null;
  updateDisplay();
}

function deleteChar() {
  if (currentInput.length === 1) {
    currentInput = '0';
  } else {
    currentInput = currentInput.slice(0, -1);
  }
  updateDisplay();
}

// Bonus: Keyboard Support
document.addEventListener('keydown', (e) => {
  if (e.key >= '0' && e.key <= '9') appendNumber(e.key);
  if (e.key === '.') appendNumber('.');
  if (e.key === '+') appendOperator('+');
  if (e.key === '-') appendOperator('-');
  if (e.key === '*') appendOperator('×');
  if (e.key === '/') {
    e.preventDefault();
    appendOperator('÷');
  }
  if (e.key === '%') appendOperator('%');
  if (e.key === 'Enter' || e.key === '=') {
    e.preventDefault();
    calculate();
  }
  if (e.key === 'Backspace') deleteChar();
  if (e.key === 'Escape') clearAll();
});

updateDisplay();