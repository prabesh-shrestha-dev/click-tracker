import { Counter } from "./Counter";
import './CounterBunch.css';

export function CounterBunch({ counters, setCounters, counterTrio }) {
  
  return (
    <div id="counter-bunch-container">
      {counterTrio?.map(counterSingle => {
        const { id } = counterSingle;
        return (
          <Counter 
            key={id} 
            counters={counters} 
            setCounters={setCounters}
            counterId={id}             
          />
        );
      })}
    </div>
  );
}