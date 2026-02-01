import { useEffect, useState } from 'react'
import { UpdateCounter } from './components/UpdateCounter'
import { CounterBunch } from './components/CounterBunch'
import './App.css'

function App() {
  const [counters, setCounters] = useState(() => {
    const stored = localStorage.getItem('counters');
    return stored ? JSON.parse(stored) : [];
  });

  const [counterTrio, setCounterTrio] = useState(() => {
    const stored = localStorage.getItem('counterTrio');
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    localStorage.setItem('counters', JSON.stringify(counters));
  }, [counters]);

  console.log(counters);

  useEffect(() => {
    localStorage.setItem('counterTrio', JSON.stringify(counterTrio));
  }, [ counterTrio ]);

  console.log(counterTrio);

  return (
    <div id="click-tracker-app">
      <UpdateCounter
        counters={counters} 
        setCounters={setCounters}
        setCounterTrio={setCounterTrio}
      />
      <CounterBunch  
        counters={counters}
        setCounters={setCounters}
        counterTrio={counterTrio}
      />
    </div>
  )
}

export default App
