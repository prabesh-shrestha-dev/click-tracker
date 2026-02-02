import { useState, useEffect } from "react";
import { v4 } from "uuid";
import './UpdateCounter.css';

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
        id="add-counter-button"
        onClick={addCounter}
      >Add Counter</button>

      <div id="counter-update-input-container">
        <button
          className="counter-update-arrow"
          onClick={() => (
            setCounterTrioIndex(prev => Math.max(1, prev - 1))
          )} 
        >◀</button>

        <input 
          id="counter-update-input"
          value={counterTrioIndex}
          onChange={updateCounterTrio}
        />

        <button
          className="counter-update-arrow"
          onClick={() => {
            const maxTrio = Math.ceil(counters.length / 3);
            return setCounterTrioIndex(prev => (
              Math.min(prev + 1, maxTrio)
            ));
          }} 
        >▶</button>
      </div>
    </div>
  );
}