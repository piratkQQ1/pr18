import logo from './logo.svg';
import './App.css';
import { useState } from 'react';

import SimpleCounter from './components/SimpleCounter';
import ColorChanger from './components/ColorChanger';
import TextDisplay from './components/TextDisplay';
import UserStatus from './components/UserStatus';
import PasswordToggle from './components/PasswordToggle';

function App() {

  let [count, setCount ] =useState(0);
  
  let [isActive, setIsActive] = useState(true);


  return (

    <div className="App">
      
      <hr/>
      
      <div>
        
      <SimpleCounter />
     <ColorChanger  />
     <TextDisplay  />
     <PasswordToggle />
      <UserStatus />
      </div>

    </div>
 
  );
}

export default App;
