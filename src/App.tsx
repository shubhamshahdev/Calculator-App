import { useState } from 'react';

// The main Calculator component
function App() {
  // ---- State Variables ----
  // display: what the user sees on screen (starts as "0")
  const [display, setDisplay] = useState<string>("0");

  // firstNumber: the number entered before pressing an operator (+, -, *, /)
  const [firstNumber, setFirstNumber] = useState<number | null>(null);

  // operator: which operation was chosen ("+", "-", "*", "/", or null if none)
  const [operator, setOperator] = useState<string | null>(null);

  // waitingForSecond: becomes true after user presses an operator,
  // so the next digits start a fresh number instead of appending
  const [waitingForSecond, setWaitingForSecond] = useState<boolean>(false);

  // ---- Helper: perform the actual math ----
  function calculate(a: number, op: string, b: number): number {
    if (op === "+") return a + b;
    if (op === "-") return a - b;
    if (op === "*") return a * b;
    if (op === "/") return b !== 0 ? a / b : 0; // avoid division by zero
    return b;
  }

  // ---- Button Handlers ----

  // Called when a digit button (0-9) is clicked
  function handleNumberClick(digit: string) {
    if (waitingForSecond) {
      // Start a new number after an operator was pressed
      setDisplay(digit);
      setWaitingForSecond(false);
    } else {
      // Append the digit to whatever is currently displayed
      setDisplay((prev) => (prev === "0" ? digit : prev + digit));
    }
  }

  // Called when an operator button (+, -, *, /) is clicked
  function handleOperatorClick(op: string) {
    const current = parseFloat(display);

    if (firstNumber !== null && operator && !waitingForSecond) {
      // If we already have a first number and operator, chain the calculation
      const result = calculate(firstNumber, operator, current);
      setDisplay(String(result));
      setFirstNumber(result);
    } else {
      // Otherwise store the current number as the first number
      setFirstNumber(current);
    }

    setOperator(op);
    setWaitingForSecond(true);
  }

  // Called when the equals (=) button is clicked
  function handleEquals() {
    if (firstNumber !== null && operator) {
      const current = parseFloat(display);
      const result = calculate(firstNumber, operator, current);
      setDisplay(String(result));
      setFirstNumber(null);
      setOperator(null);
      setWaitingForSecond(false);
    }
  }

  // Called when the Clear (C) button is clicked — resets everything
  function handleClear() {
    setDisplay("0");
    setFirstNumber(null);
    setOperator(null);
    setWaitingForSecond(false);
  }

  // ---- Render the UI ----
  const buttons = [
    ["7","8","9","+"],
    ["4","5","6","-"],
    ["1","2","3","*"],
    ["C","0","=","/"],
  ];

  return (
    <div className="calculator">
      {/* Display screen showing the current number */}
      <div className="display">{display}</div>

      {/* Button grid */}
      <div className="buttons">
        {buttons.flat().map((label) => {
          const isNumber = /^[0-9]$/.test(label);
          const isClear = label === "C";
          const isEquals = label === "=";
          const isOperator = /^[+\-*/]$/.test(label);

          // Decide which function to call when this button is clicked
          const handleClick = () => {
            if (isNumber) handleNumberClick(label);
            else if (isClear) handleClear();
            else if (isEquals) handleEquals();
            else if (isOperator) handleOperatorClick(label);
          };

          return (
            <button
              key={label}
              className={`btn ${isOperator ? "operator" : ""} ${isClear ? "clear" : ""} ${isEquals ? "equals" : ""}`}
              onClick={handleClick}
            >
              {label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default App;
