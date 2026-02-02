import { useState } from "react";
import './Counter.css';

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
      <button 
        className="counter-delete-button"
        onClick={() => {
          setCounters(counters => (
            counters.filter(counter => counter.id !== counterId)
          ));
          localStorage.removeItem(`input-value-${counterId}`);
        }}
      >X</button>

      <div className="counter">
        <div className="count">
          Count: <span>{
            counters.find(counter => counter.id === counterId)?.count
          }</span>
        </div>

        <div className="count-update-container">
          <button
            className="count-increase-button"
            onClick={increaseCount}
          >+</button>

          <input
            className="count-input"
            type="number"
            value={inputValue}
            onChange={handleInput}
          />
          
          <button
            className="count-decrease-button"
            onClick={decreaseCount}
          >-</button>
        </div>
      </div>

    </div>
  );
}