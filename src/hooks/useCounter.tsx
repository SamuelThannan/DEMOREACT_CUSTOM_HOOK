import { useState } from "react"


export const useCounter = () => {

    //En statevariabel för att hålla värdet på räknaren
    const[count, setCount] = useState<number>(0);

    const increment = () => {
        setCount(count + 1);
    }

    const decrement = () => {
        setCount(count - 1);
    }

    const reset = () => {
        setCount(0);
    }

    //Denna används för att känna av hur många tecken som matats in i en textbox
    const change = (event: any) => {

        const length = event.target.value.length;
        setCount(length);
    }

    return({count, increment, decrement, reset, change});
}