import React from "react";

export default function Keys({ onClick, onClear, onDelete, onCalculate }) {
  const buttons = [
    "(", ")", "%", "AC",
    "7", "8", "9", "/",
    "4", "5", "6", "*",
    "1", "2", "3", "-",
    "0", ".", "=", "+",
    "√", "x²", "⌫", "±"
  ];

  const handleClick = (btn) => {
    switch (btn) {
      case "AC": return onClear();
      case "⌫": return onDelete();
      case "=": return onCalculate();
      case "√": return onClick("Math.sqrt(");
      case "x²": return onClick("**2");
      case "±": return onClick("*-1");
      default: return onClick(btn);
    }
  };

  return (
    <div className="grid grid-cols-4 gap-2">
      {buttons.map((btn, i) => (
        <button
          key={i}
          onClick={() => handleClick(btn)}
          className={`p-2 rounded-lg font-semibold text-white shadow-sm transition active:scale-95 text-sm
          ${btn === "="
            ? "bg-green-500 col-span-2"
            : btn === "AC"
            ? "bg-red-500"
            : btn === "⌫"
            ? "bg-yellow-500"
            : "bg-gray-700 hover:bg-gray-600"
          }`}
        >
          {btn}
        </button>
      ))}
    </div>
  );
}
