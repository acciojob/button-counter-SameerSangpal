import React, { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  const handleClick = () => {
    setCount(count + 1);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      {/* Paragraph showing the counter */}
      <p>Button clicked {count} times</p>

      {/* Button that increments counter */}
      <button onClick={handleClick}>Click Me</button>
    </div>
  );
}

export default App;
