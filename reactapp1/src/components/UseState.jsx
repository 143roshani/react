import React, { useState, useEffect } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);

  function handleDecrease() {
    setCount(count - 1);
  }

  function handleIncrease() {
    setCount(count + 1);
  }

  useEffect(() => {
    console.log("The component mounted or count changed");
  }, [count]);

  return (
    <div>
      <h2>Count: {count}</h2>
      <button onClick={handleDecrease} type="button">Decrease</button>
      <button onClick={handleIncrease} type="button">Increase</button>
    </div>
  );
};

export default Counter;
