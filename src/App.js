import useCounter from "./useCounter";
import "./App.css";

function Counter() {
  const { count, increment, decrement, reset } = useCounter(5);
   

  

  return (
    <div>
      <h2>Count: {count}</h2>
      <div className="teja">
      <button type="button" class="btn btn-primary btn-sm" onClick={increment}>+</button>
            <button type="button" class="btn btn-primary btn-sm" onClick={decrement}>-</button>
                        <button type="button" class="btn btn-primary btn-sm" onClick={reset}>Reset</button>
</div>
    </div>
  );
}

export default Counter;

