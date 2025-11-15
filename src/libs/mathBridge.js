// Browser-compatible math operations (no Node.js dependencies)

// Simple math operations for browser
export function runMath(opInput, a, b) {
  return new Promise((resolve, reject) => {
    const aNum = Number(a);
    const bNum = Number(b);
    
    if (Number.isNaN(aNum) || Number.isNaN(bNum)) {
      return reject(new Error("Invalid numeric arguments"));
    }

    // Resolve operator symbol to operation
    const opName = resolveOp(opInput);
    if (!opName) {
      return reject(new Error("Unknown operator: " + String(opInput)));
    }

    try {
      let result;
      switch (opName) {
        case "add":
        case "plus":
          result = aNum + bNum;
          break;

        case "subtract":
        case "minus":
          result = aNum - bNum;
          break;

        case "multiply":
        case "times":
        case "mul":
          result = aNum * bNum;
          break;

        case "divide":
        case "div":
          if (bNum === 0) {
            return reject(new Error("Division by zero"));
          }
          result = aNum / bNum;
          break;

        default:
          return reject(new Error(`Unsupported operation: ${opName}`));
      }

      resolve(result);
    } catch (err) {
      reject(err);
    }
  });
}

// Helper to resolve operator symbols to operation names
function resolveOp(input) {
  if (!input) return null;

  // Direct operation names
  if (typeof input === "string" && /^[A-Za-z_-]+$/.test(input)) {
    return input;
  }

  // Common symbols
  if (input === "*" || input === "×" || input === "x" || input === "·") {
    return "multiply";
  }
  if (input === "/" || input === "÷") {
    return "divide";
  }
  if (input === "+") {
    return "add";
  }
  if (input === "-") {
    return "subtract";
  }

  return null;
}