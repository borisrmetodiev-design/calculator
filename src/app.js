import { loadCalculatorData } from './libs/load.js';

// Auto-scale button text
function autoScaleButtonText() {
  const buttons = document.querySelectorAll('.button span');
  buttons.forEach(span => {
    const button = span.parentElement;
    span.style.fontSize = '';
    const computedStyle = window.getComputedStyle(span);
    const originalFontSize = parseFloat(computedStyle.fontSize);
    const maxWidth = button.clientWidth - 8;
    const maxHeight = button.clientHeight - 8;

    const tempSpan = document.createElement('span');
    tempSpan.style.visibility = 'hidden';
    tempSpan.style.position = 'absolute';
    tempSpan.style.fontSize = computedStyle.fontSize;
    tempSpan.style.fontFamily = computedStyle.fontFamily;
    tempSpan.style.fontWeight = computedStyle.fontWeight;
    tempSpan.textContent = span.textContent;
    document.body.appendChild(tempSpan);

    const textWidth = tempSpan.offsetWidth;
    const textHeight = tempSpan.offsetHeight;
    document.body.removeChild(tempSpan);

    if (textWidth > maxWidth || textHeight > maxHeight) {
      const scale = Math.min(maxWidth / textWidth, maxHeight / textHeight) * 0.9;
      span.style.fontSize = `${originalFontSize * scale}px`;
    }
  });
}

window.addEventListener('DOMContentLoaded', async () => {
  const { buttons, shiftMappings, shiftOnlyButtons } = await loadCalculatorData();
  buildCalculator(buttons);
  initModeSwitching();
  initShift(shiftMappings, shiftOnlyButtons);
  setTimeout(autoScaleButtonText, 10);

  setTimeout(() => {
    autoScaleButtonText();
    initButtonListeners(); // <-- initialize display logic
  }, 10);
  
});

let currentMode = 'standard';
let shiftActive = false;

// --- Build calculator dynamically from JSON ---
function buildCalculator(buttonData) {
  const container = document.getElementById('buttons');
  container.innerHTML = '';

  const createRow = (rowData, mode) => {
    const rowDiv = document.createElement('div');
    rowDiv.classList.add('button-row');
    if (mode === 'scientific') rowDiv.classList.add('scientific-only');
    if (mode === 'standard') rowDiv.classList.add('standard-only');

    rowData.buttons.forEach(btn => {
      const button = document.createElement('div');
      button.classList.add('button', btn.type);
      button.dataset.key = btn.key;
      if (btn.normal) button.dataset.normal = btn.normal;

      // Wrap label in span for scaling
      const span = document.createElement('span');
      span.textContent = btn.label;
      button.appendChild(span);

      // Set span columns for CSS grid
      button.style.gridColumn = `span ${btn.span || 1}`;

      rowDiv.appendChild(button);
    });

    container.appendChild(rowDiv);
  };

  Object.entries(buttonData).forEach(([mode, data]) => {
    data.rows.forEach(row => createRow(row, mode));
  });
}

// --- Mode switching ---
function initModeSwitching() {
  const modeMenuButton = document.getElementById('modeMenuButton');
  const modeMenu = document.getElementById('modeMenu');
  const modeIndicator = document.getElementById('modeIndicator');
  const calculator = document.querySelector('.calculator');
  const modeOptions = document.querySelectorAll('.mode-option');

  if (!modeMenuButton || !modeMenu || !modeIndicator || !calculator) return;

  modeMenuButton.addEventListener('click', e => {
    e.stopPropagation();
    modeMenu.classList.toggle('show');
  });

  document.addEventListener('click', e => {
    if (!modeMenu.contains(e.target) && e.target !== modeMenuButton) {
      modeMenu.classList.remove('show');
    }
  });

  modeOptions.forEach(option => {
    option.addEventListener('click', e => {
      e.stopPropagation();
      const selectedMode = option.dataset.mode;

      modeOptions.forEach(opt => opt.classList.remove('active'));
      option.classList.add('active');

      calculator.classList.remove('standard-mode', 'scientific-mode');
      calculator.classList.add(`${selectedMode}-mode`);
      modeIndicator.textContent = selectedMode === 'standard' ? 'Standard' : 'Scientific';
      modeMenu.classList.remove('show');
      currentMode = selectedMode;

      setTimeout(autoScaleButtonText, 10);
    });
  });

  calculator.classList.add('standard-mode');
  modeOptions[0].classList.add('active');
}

// --- Shift functionality ---
function initShift(shiftMappings, shiftOnlyButtons) {
  const shiftButton = document.getElementById('shiftButton');
  const calculator = document.querySelector('.calculator');

  if (!shiftButton || !calculator) return;

  shiftButton.addEventListener('click', () => {
    shiftActive = !shiftActive;
    calculator.classList.toggle('shift-active', shiftActive);
    shiftButton.classList.toggle('active', shiftActive);
    updateShiftButtons(shiftMappings);
    setTimeout(autoScaleButtonText, 10);
  });
}

function updateShiftButtons(shiftMappings) {
  const buttons = document.querySelectorAll('.button[data-normal]');
  buttons.forEach(button => {
    const normal = button.dataset.normal;
    const shiftText = shiftMappings[normal];
    button.querySelector('span').textContent = shiftActive && shiftText ? shiftText : normal;
  });
}
// --- Display logic ---
const display = document.getElementById('display');
let currentInput = ''; // current expression
let lastResult = null;

function updateDisplay() {
  display.textContent = currentInput || '0';
}

// --- Handle button presses ---
function handleButtonPress(button) {
  const type = button.dataset.type;
  const key = button.dataset.key;

  switch (type) {
    case 'number':
    case 'operator':
      currentInput += key;
      break;

    case 'special':
      if (key === 'AC') {
        currentInput = '';
      } else if (key === 'DEL') {
        currentInput = currentInput.slice(0, -1);
      } else if (key === 's-d') {
        // You can implement sign flip here
        if (currentInput) {
          if (currentInput.startsWith('-')) {
            currentInput = currentInput.slice(1);
          } else {
            currentInput = '-' + currentInput;
          }
        }
      }
      break;

    case 'equals':
      try {
        // Basic eval for now; later you can call your C++ backend
        // Replace × and ÷ with * and /
        const sanitizedInput = currentInput.replace(/×/g, '*').replace(/÷/g, '/');
        lastResult = eval(sanitizedInput);
        currentInput = String(lastResult);
      } catch (e) {
        currentInput = 'Error';
      }
      break;
  }

  updateDisplay();
}

// --- Add event listeners for buttons ---
function initButtonListeners() {
  const buttons = document.querySelectorAll('.button');
  buttons.forEach(button => {
    button.addEventListener('click', () => {
      handleButtonPress(button);
    });
  });
}

