import { useState, useEffect } from "react";
import { v4 } from "uuid";

export function UpdateCounter({ counters, setCounters, setCounterTrio }) {
  const [counterTrioIndex, setCounterTrioIndex] = useState(1);

  useEffect(() => {
    const i = (counterTrioIndex - 1) * 3;
    setCounterTrio(counters.slice(i, i + 3));
  }, [counters, counterTrioIndex, setCounterTrio]);

  const addCounter = () => {
    const id = v4();
    setCounters(prev => ([
      ...prev, 
      {
        id,
        count: 0,
      }
    ]));
  }

  const updateCounterTrio = (event) => {
    const value = Number(event.target.value);
    if (value < 1 || !Number.isInteger(value)) return;

    const maxTrio = Math.ceil(counters.length / 3);
    if (value > maxTrio) return;
    setCounterTrioIndex(value);
  }

  return (
    <div id="update-counter-container">
      <button
        onClick={addCounter}
      >Add Counter</button>

      <input 
        style={{ width: 40 }}
        type="number"
        value={counterTrioIndex}
        onChange={updateCounterTrio}
      />
    </div>
  );
}