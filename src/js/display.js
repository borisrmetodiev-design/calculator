// --- Display logic ---
const display = document.getElementById('display');
import { runMath } from '../libs/mathBridge.js';
let currentInput = ''; // Current expression

export function updateDisplay() {
    if (!display) return;

    // Show symbols directly
    let displayText = currentInput;
    const maxChars = 16;

    // Shrink font size for long expressions
    if (displayText.length > maxChars) {
        display.style.fontSize = `${48 - (displayText.length - maxChars) * 1.5}px`;
    } else {
        display.style.fontSize = '48px';
    }

    display.textContent = displayText || '0';
}

export async function handleButtonPress(button) {
    const type = button.dataset.type;
    const value = button.dataset.value || button.dataset.key;
  
    switch (type) {
      case 'number':
      case 'operator':
      case 'special':
        currentInput += value;
        break;
  
      case "equals":
{
    // build regex dynamically from operators.json
    const symbols = Object.keys(operatorMap)
        .map(s => "\\" + s)         // escape special regex chars
        .join("");

    const regex = new RegExp(`(-?\\d+)\\s*([${symbols}])\\s*(-?\\d+)`);
    const match = currentInput.match(regex);
    if (!match) return;

    const a = parseFloat(match[1]);
    const symbol = match[2];
    const b = parseFloat(match[3]);

    runMath(symbol, a, b).then(result => {
        currentInput = String(result);
        updateDisplay();
    });

    break;
}
  
        if (op) {
          try {
            const result = await runMath(op, a, b);
            currentInput = String(result);
          } catch (err) {
            console.error(err);
            currentInput = 'Error';
          }
        }
        break;
    }
  
    updateDisplay();
  }

export function initButtonListeners() {
    const buttons = document.querySelectorAll('.button');
    buttons.forEach(button => {
        button.addEventListener('click', () => handleButtonPress(button));
    });
}
