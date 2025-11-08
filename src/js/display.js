// --- Display logic ---
const display = document.getElementById('display');
let currentInput = ''; // Current expression
let lastResult = null;

function updateDisplay() {
    if (!display) return;
  
    // Replace * and / with symbols for display
    let displayText = currentInput
      .replace(/\*/g, '×')
      .replace(/\//g, '÷');
  
    // Shrink font size for long expressions
    const maxChars = 16; // max chars before shrinking
    if (displayText.length > maxChars) {
      display.style.fontSize = `${48 - (displayText.length - maxChars) * 1.5}px`;
    } else {
      display.style.fontSize = '48px';
    }
  
    display.textContent = displayText || '0';
  }
  

  export function handleButtonPress(button) {
    const type = button.dataset.type;
    const key = button.dataset.key;
  
    switch (type) {
      case 'number':
      case 'operator':
        // Always append the symbol to the display
        const symbolMap = { multiply: '×', divide: '÷', add: '+', subtract: '−' };
        currentInput += symbolMap[key] || key;
        break;
  
      case 'special':
        const value = button.dataset.value || button.dataset.key;
        if (value === 'AC') {
          currentInput = '';
        } else if (value === 'DEL') {
          currentInput = currentInput.slice(0, -1);
        } else if (value === 's-d') {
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
        // For now, do nothing — calculation handled by C++ backend later
        break;
    }
  
    updateDisplay();
}

// Initialize event listeners for buttons
export function initButtonListeners() {
  const buttons = document.querySelectorAll('.button');
  buttons.forEach(button => {
    button.addEventListener('click', () => {
      handleButtonPress(button);
    });
  });
}

window.addEventListener('resize', updateDisplay);
