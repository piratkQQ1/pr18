import {useState} from 'react' ;

function SimpleCounter () {
const [count, SetCount] = useState(0);

    const increment = () => {
        SetCount(count+1)
    };
    const decrement = () => {
        SetCount(count-1)
    };

    const reset = () => {
            SetCount(0)
        };

    return (
        <div>
        <p>Текущее значение: {count}</p>
        <button OnClick={increment}>+1</button>
        <button OnClick={decrement}>-1</button>
        <button OnClick={reset}>Сброс</button>
        </div>
        ); 

}

export default SimpleCounter;