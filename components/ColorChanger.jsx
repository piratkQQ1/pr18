import {useState} from 'react' ;

function ColorChanger () {
const [color, setColor] = useState('white');


    
    return (
        <div>
        <h2>Цвет фона: {color}</h2>
        <button OnClick={() => setColor('red')}>Красный</button>
        <button OnClick={() => setColor('blue')}>Голубой</button>
        </div>
        ); 

}

export default ColorChanger;