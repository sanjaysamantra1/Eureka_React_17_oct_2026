import { useState } from 'react';

export default function CounterDemo() {
    const [count, setCount] = useState(0);

    const increment = () => setCount(count + 1);
    const decrement = () => setCount(count - 1);
    const reset = () => setCount(0);

    return <>
        <h3>Counter Example</h3>
        <div>Count:{count}</div>

        <button className="btn btn-secondary" onClick={decrement}>Decrement</button>
        <button className="btn btn-danger mx-2" onClick={reset}>Reset</button>
        <button className="btn btn-primary" onClick={increment}>Increment</button>

    </>
}