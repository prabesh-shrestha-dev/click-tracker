import { Counter } from "./Counter";

export function CounterBunch({ counters, setCounters, counterTrio }) {
  
  return (
    <div className="counter-bunch">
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