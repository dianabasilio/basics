// Button.js
import React from "react";
import { useTheme } from "./ThemeContext";

const Button = ({ children, onClick }) => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      style={{
        backgroundColor: theme === "light" ? "#f0f0f0" : "#333",
        color: theme === "light" ? "#333" : "#f0f0f0",
        padding: "10px",
        border: "none",
        cursor: "pointer",
      }}
      onClick={onClick ?? toggleTheme}
    >
      {children}
    </button>
  );
};

export default Button;
