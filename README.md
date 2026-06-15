# Calculator App

A simple calculator built with **React**, **TypeScript**, and **Vite** — perfect for beginners learning React fundamentals.

## Features

- Number buttons (0-9)
- Addition (+), Subtraction (-), Multiplication (\*), Division (/)
- Equals (=) button to get the result
- Clear (C) button to reset everything
- Clean, centered UI with basic CSS

## How to Run

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

## Project Structure

```
calculator-app/
├── index.html          # HTML entry point
├── package.json        # Project config & dependencies
├── tsconfig.json       # TypeScript config
├── vite.config.ts      # Vite config
└── src/
    ├── main.tsx        # Mounts App into the DOM
    ├── App.tsx         # Main calculator component with all logic
    └── App.css         # Styles
```

Only 3 source files — no complex folder structure.

## Learning Notes

### State Management (`useState`)

The app uses 4 pieces of state in `App.tsx`:

- **`display`** — the number shown on screen
- **`firstNumber`** — the number entered before pressing an operator
- **`operator`** — which operation was chosen (`+`, `-`, `*`, `/`)
- **`waitingForSecond`** — a flag that tells the app to start a new number after an operator

### How Button Clicks Work

Each button calls one of four functions:

- **Number buttons** → `handleNumberClick()` — appends the digit to the display, or starts a fresh number if waiting for the second number
- **Operator buttons** → `handleOperatorClick()` — saves the current display as `firstNumber` and remembers which operator was pressed
- **Equals button** → `handleEquals()` — runs `calculate()` using the first number, operator, and current display, then shows the result
- **Clear button** → `handleClear()` — resets everything back to "0"

### How Calculations Work

The `calculate()` function takes two numbers and an operator, then returns the result:

```ts
function calculate(a: number, op: string, b: number): number {
  if (op === "+") return a + b;
  if (op === "-") return a - b;
  if (op === "*") return a * b;
  if (op === "/") return b !== 0 ? a / b : 0; // avoid division by zero
  return b;
}
```

The app also supports **chaining** — pressing `5 + 3 + 2 =` works because each operator press runs the previous calculation before storing the new operator.

## Modifying the App

Try these exercises:

1. **Add a decimal point (.) button** — handle it like a number but only allow one per number
2. **Add a +/- toggle** — negate the current display value
3. **Add keyboard support** — listen for `keydown` events and map them to button clicks
4. **Add a history display** — show past calculations below the buttons
