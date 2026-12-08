# Ex04 Simple Calculator - React Project
## Date:08-12-2026
## Name : PRIYADHARSHINI P
## Reg No : 212224040252

## AIM
To  develop a Simple Calculator using React.js with clean and responsive design, ensuring a smooth user experience across different screen sizes.

## ALGORITHM
### STEP 1
Create a React App.

### STEP 2
Open a terminal and run:
  <ul><li>npx create-react-app simple-calculator</li>
  <li>cd simple-calculator</li>
  <li>npm start</li></ul>

### STEP 3
Inside the src/ folder, create a new file Calculator.js and define the basic structure.

### STEP 4
Plan the UI: Display screen, number buttons (0-9), operators (+, -, *, /), clear (C), and equal (=).

### STEP 5
Create a new file Calculator.css in src/ and add the styling.

### STEP 6
Open src/App.js and modify it.

### STEP 7
Start the development server.
  npm start

### STEP 8
Open http://localhost:3000/ in the browser.

### STEP 9
Test the calculator by entering numbers and operations.

### STEP 10
Fix styling issues and refine content placement.

### STEP 11
Deploy the website.

### STEP 12
Upload to GitHub Pages for free hosting.

## PROGRAM
### App.jsx: 
```

import Calculator from "./Calculator";
import "./App.css";

function App() {
  return (
    <div className="app-container">

      <div className="visual-background">
        <div className="orb orb-one"></div>
        <div className="orb orb-two"></div>
        <div className="orb orb-three"></div>

        <div className="ring ring-one"></div>
        <div className="ring ring-two"></div>

        <div className="shape shape-one"></div>
        <div className="shape shape-two"></div>
        <div className="shape shape-three"></div>
      </div>

      <header className="main-header">
        <h1>NUMORA</h1>
        <p>A SMARTER WAY TO CALCULATE</p>
      </header>

      <main className="main-content">
        <Calculator />
      </main>

      
<footer className="main-footer">
  <p>
    <strong>Name:</strong> Priyadharshini P
  </p>
  <p>
    <strong>Register No:</strong> 212224040252
  </p>
</footer>
</div>
);
}

export default App;
```

### Calculator.jsx: 
```

import { useState } from "react";
import "./Calculator.css";

function Calculator() {
  const [current, setCurrent] = useState("0");
  const [stored, setStored] = useState(null);
  const [operator, setOperator] = useState(null);
  const [newNumber, setNewNumber] = useState(false);

  const formatResult = (value) => {
    if (!Number.isFinite(value)) return "Error";
    return String(Number(value.toPrecision(12)));
  };

  const calculateResult = (first, second, op) => {
    switch (op) {
      case "+":
        return first + second;
      case "−":
        return first - second;
      case "×":
        return first * second;
      case "÷":
        return second === 0 ? "Error" : first / second;
      default:
        return second;
    }
  };

  const handleNumber = (number) => {
    if (current === "Error" || newNumber) {
      setCurrent(number);
      setNewNumber(false);
    } else {
      setCurrent(current === "0" ? number : current + number);
    }
  };

  const handleDecimal = () => {
    if (current === "Error" || newNumber) {
      setCurrent("0.");
      setNewNumber(false);
    } else if (!current.includes(".")) {
      setCurrent(current + ".");
    }
  };

  const clear = () => {
    setCurrent("0");
    setStored(null);
    setOperator(null);
    setNewNumber(false);
  };

  const backspace = () => {
    if (current === "Error" || newNumber) {
      setCurrent("0");
      setNewNumber(false);
    } else {
      setCurrent(
        current.length > 1 ? current.slice(0, -1) : "0"
      );
    }
  };

  const chooseOperator = (op) => {
    if (current === "Error") return;

    const value = parseFloat(current);

    if (operator && !newNumber) {
      const result = calculateResult(stored, value, operator);
      const formatted =
        typeof result === "number" ? formatResult(result) : result;

      if (formatted === "Error") {
        setCurrent("Error");
        setStored(null);
        setOperator(null);
        setNewNumber(true);
        return;
      }

      setStored(Number(formatted));
      setCurrent(formatted);
    } else {
      setStored(value);
    }

    setOperator(op);
    setNewNumber(true);
  };

  const calculate = () => {
    if (!operator || stored === null || current === "Error") return;

    const result = calculateResult(
      stored,
      parseFloat(current),
      operator
    );

    setCurrent(
      typeof result === "number" ? formatResult(result) : result
    );

    setStored(null);
    setOperator(null);
    setNewNumber(true);
  };

  return (
    <section className="calculator">

      <div className="display">
        <div className="previous-value">
          {stored !== null ? `${stored} ${operator || ""}` : ""}
        </div>

        <div className="current-value" aria-live="polite">
          {current}
        </div>
      </div>

      <div className="calculator-buttons">

        <button className="utility" onClick={clear}>AC</button>
        <button className="utility" onClick={backspace}>⌫</button>
        <button className="operator" onClick={() => chooseOperator("÷")}>÷</button>
        <button className="operator" onClick={() => chooseOperator("×")}>×</button>

        <button onClick={() => handleNumber("7")}>7</button>
        <button onClick={() => handleNumber("8")}>8</button>
        <button onClick={() => handleNumber("9")}>9</button>
        <button className="operator" onClick={() => chooseOperator("−")}>−</button>

        <button onClick={() => handleNumber("4")}>4</button>
        <button onClick={() => handleNumber("5")}>5</button>
        <button onClick={() => handleNumber("6")}>6</button>
        <button className="operator" onClick={() => chooseOperator("+")}>+</button>

        <button onClick={() => handleNumber("1")}>1</button>
        <button onClick={() => handleNumber("2")}>2</button>
        <button onClick={() => handleNumber("3")}>3</button>
        <button className="equals" onClick={calculate}>=</button>

        <button className="zero" onClick={() => handleNumber("0")}>0</button>
        <button onClick={handleDecimal}>.</button>

      </div>

    </section>
  );
}

export default Calculator;
```

### App.css: 
```

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html,
body,
#root {
  width: 100%;
  min-width: 320px;
  min-height: 100%;
}

body {
  font-family: "Segoe UI", Arial, sans-serif;
  background: #090d20;
}

.app-container {
  width: 100%;
  height: 100vh;
  height: 100svh;
  min-height: 520px;
  position: relative;
  isolation: isolate;
  overflow: hidden;

  display: flex;
  flex-direction: column;
  align-items: center;

  padding: 22px 16px 12px;
  color: white;

  background:
    radial-gradient(ellipse at 10% 15%, rgba(105, 53, 183, 0.25), transparent 35%),
    radial-gradient(ellipse at 90% 85%, rgba(43, 93, 190, 0.23), transparent 38%),
    linear-gradient(135deg, #080c1d, #11152e 55%, #090e21);
}

/* Decorative background */

.visual-background {
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
  z-index: -1;
}

.orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(65px);
}

.orb-one {
  width: 230px;
  height: 230px;
  background: #8138d3;
  opacity: 0.35;
  top: -100px;
  left: -80px;
}

.orb-two {
  width: 270px;
  height: 270px;
  background: #315fd4;
  opacity: 0.28;
  bottom: -120px;
  right: -90px;
}

.orb-three {
  width: 150px;
  height: 150px;
  background: #bd4bc8;
  opacity: 0.13;
  top: 45%;
  left: 8%;
}

/* Floating geometric rings */

.ring {
  position: absolute;
  border: 1px solid rgba(172, 155, 255, 0.18);
  border-radius: 50%;
  transform: rotate(-30deg);
}

.ring-one {
  width: 230px;
  height: 90px;
  top: 22%;
  right: -60px;
  animation: float 9s ease-in-out infinite;
}

.ring-two {
  width: 180px;
  height: 70px;
  bottom: 15%;
  left: -60px;
  border-color: rgba(105, 183, 255, 0.2);
  animation: float 11s ease-in-out infinite reverse;
}

.shape {
  position: absolute;
  border: 1px solid rgba(190, 174, 255, 0.2);
  background: rgba(139, 119, 255, 0.04);
  backdrop-filter: blur(5px);
}

.shape-one {
  width: 42px;
  height: 42px;
  top: 20%;
  left: 15%;
  border-radius: 12px;
  transform: rotate(35deg);
  animation: float 7s ease-in-out infinite;
}

.shape-two {
  width: 25px;
  height: 25px;
  bottom: 23%;
  right: 17%;
  border-radius: 50%;
  animation: float 8s ease-in-out infinite reverse;
}

.shape-three {
  width: 35px;
  height: 35px;
  top: 65%;
  right: 10%;
  border-radius: 8px;
  transform: rotate(45deg);
  animation: float 10s ease-in-out infinite;
}

@keyframes float {
  0%, 100% {
    translate: 0 0;
  }

  50% {
    translate: 0 -18px;
  }
}

/* Header */

.main-header {
  text-align: center;
  flex-shrink: 0;
  z-index: 1;
  margin-bottom: 12px;
}

.main-header h1 {
  font-size: clamp(38px, 5vw, 54px);
  font-weight: 900;
  letter-spacing: 7px;

  background: linear-gradient(
    100deg,
    #3acbff,
    #8472ff 55%,
    #d58aff
  );

  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;

  filter: drop-shadow(0 0 18px rgba(117, 94, 255, 0.2));
}

.main-header p {
  color: #b1bce4;
  font-size: 10px;
  letter-spacing: 3px;
  margin-top: 5px;
}

/* Main calculator position */

.main-content {
  flex: 1;
  min-height: 0;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1;
}

/* Footer */

.main-footer {
  flex-shrink: 0;
  text-align: center;
  color: #a1a9c9;
  font-size: 11px;
  line-height: 1.8;
  margin-top: 10px;
  z-index: 1;
}

.main-footer strong {
  color: #d5c8ff;
}

.footer-divider {
  color: #66739d;
}

.copyright {
  display: block;
  font-size: 9px;
  color: #727e9f;
  letter-spacing: 1px;
}

/* Short screens */

@media (max-height: 700px) {
  .app-container {
    padding-top: 10px;
    padding-bottom: 7px;
  }

  .main-header {
    margin-bottom: 5px;
  }

  .main-header h1 {
    font-size: 36px;
  }

  .main-footer {
    margin-top: 5px;
  }
}

/* Mobile */

@media (max-width: 480px) {
  .app-container {
    padding-left: 12px;
    padding-right: 12px;
  }

  .main-header h1 {
    font-size: 39px;
    letter-spacing: 5px;
  }

  .main-header p {
    font-size: 9px;
    letter-spacing: 2px;
  }

  .main-footer {
    font-size: 9px;
  }

  .shape-one {
    left: 5%;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ring,
  .shape {
    animation: none;
  }
}
```
 
### index.css: 
```

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  min-width: 320px;
}

button {
  font-family: inherit;
  -webkit-tap-highlight-color: transparent;
}

button:focus-visible {
  outline: 2px solid #b9a5ff;
  outline-offset: 3px;
}
```

## OUTPUT

![NUMORA Calculator Output](screenshot/num.jpeg)


## RESULT
The program for developing a simple calculator in React.js is executed successfully.