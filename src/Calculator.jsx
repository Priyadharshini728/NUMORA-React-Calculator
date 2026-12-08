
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
