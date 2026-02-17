import { useCounter } from "../../hooks/useCounter";

const CounterForm = () => {

    const{count, decrement, increment, reset, change} = useCounter();

    return(<>
        <textarea maxLength={25} onKeyUp={change}></textarea>
        <p>{count}</p>

        <button onClick={increment}>+</button>
        <button onClick={decrement}>-</button>
        <button onClick={reset}>nollställ</button>
    
    </>)

}

export default CounterForm;