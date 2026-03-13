import {useState} from 'react';
function Counter() {
    const [count, setCount] = useState(0);
    return(
        <>
         <div className="card">
        <h1>Count is {count}</h1>
        <button onClick={() => setCount((count) => count + 1)}>
          Increase
        </button>
        <button onClick={() => setCount((count) => count - 1)}>Decrease</button>
        <button onClick={() => setCount((count) => count * 2)}>Double</button>
        <button onClick={() => setCount((count) => count / 2)}>Half</button>
        <button onClick={() => setCount(0)}>Reset</button>
      </div>
        </>
    )
}export default Counter;