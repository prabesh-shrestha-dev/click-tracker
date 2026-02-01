import { useState } from "react";

export function Counter({ counters, setCounters, counterId }) {
  const [inputValue, setInputValue] = useState(
    Number(localStorage.getItem(`input-value-${counterId}`)) || 1
  );

  function increaseCount() {
    setCounters(prev => (
      prev.map(counter => (
        counter.id === counterId
          ? { ...counter, count: counter.count + inputValue}
          : counter
      ))
    ));
  }

  function decreaseCount() {
    setCounters(prev => (
      prev.map(counter => (
        counter.id === counterId
          ? { ...counter, count: counter.count - inputValue}
          : counter
      ))
    ));
  }

  function handleInput(event) {
    const value = Number(event.target.value);
    if (Number.isNaN(value) || value < 1) return;

    setInputValue(value);
    localStorage.setItem(`input-value-${counterId}`, JSON.stringify(value));
  }

  return (
    <div className="counter-container">
      <div className="counter">
        <button
          onClick={increaseCount}
        >+</button>

        <input
          value={inputValue}
          style={{ width: 20 }}
          onChange={handleInput}
        />
        
        <button
          onClick={decreaseCount}
        >-</button>

        <div>
          Count: {
            counters.find(counter => counter.id === counterId)?.count
          }
        </div>
      </div>

      <button 
        className="counter-delete-button"
        onClick={() => {
          setCounters(counters => (
            counters.filter(counter => counter.id !== counterId)
          ));
          localStorage.removeItem(`input-value-${counterId}`);
        }}
      >X</button>
    </div>
  );
}