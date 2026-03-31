import React, { useState } from "react";
import Keys from "./Keys";

export default function Calculator() {
  const [input, setInput] = useState("");

  const handleClick = (value) => {
    setInput((prev) => prev + value);
  };

  const clearInput = () => setInput("");

  const deleteLast = () => setInput((prev) => prev.slice(0, -1));

  const calculate = () => {
    try {
      const result = eval(input);
      setInput(String(result));
    } catch {
      setInput("Error");
    }
  };

  return (
    <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-4 rounded-2xl shadow-xl w-72">
      <h1 className="text-white text-lg text-center font-bold mb-3">
        ⚡ Calculator
      </h1>

      <div className="bg-black/40 p-3 rounded-xl mb-3">
        <input
          value={input}
          readOnly
          className="w-full text-right text-xl bg-transparent text-white outline-none"
        />
      </div>

      <Keys
        onClick={handleClick}
        onClear={clearInput}
        onDelete={deleteLast}
        onCalculate={calculate}
      />
    </div>
  );
}
