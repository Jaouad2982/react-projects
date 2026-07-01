import { useState } from "react";
function App() {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(0);

  function addCount() {
    setCount((prevCount) => prevCount + 1);
  }

  function subCount() {
    if (count > 0) setCount((prevCount) => prevCount - 1);
  }

  return (
    <div>
      <div>
        <button>-</button>step: {step}
        <button>+</button>
      </div>
      <div>
        <button onClick={subCount}>-</button>count: {count}
        <button onClick={addCount}>+</button>
      </div>
    </div>
  );
}

export default App;
