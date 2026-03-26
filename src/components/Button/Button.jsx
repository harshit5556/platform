import { useState } from "react";
import "./Button.css";

const Button = ({ children, variant = "primary", fullWidth }) => {
  const [count, setCount] = useState(0);

  // Increase logic
  const handleIncrease = () => {
    if (count >= 0) {
      setCount(count + 1);
    }
  };

  // Decrease logic
  const handleDecrease = () => {
    if (count > 0) {
      setCount(count - 1);
    }
  };

  return (
    <div>
      <p>Count: {count}</p>

      <button
        className={`btn btn-${variant} ${fullWidth ? "btn-full" : ""}`}
        onClick={handleIncrease}
      >
        ➕ Increase
      </button>

      <button
        className={`btn btn-secondary`}
        onClick={handleDecrease}
      >
        ➖ Decrease
      </button>
    </div>
  );
};

export default Button;