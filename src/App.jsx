import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Button_ from './Components/Button/Button_'

function App() {
  // const [count, setCount] = useState(0)

  // var count = 0;
  let [count, setcount] = useState(0)

  function increment() {
    setcount(count + 1);

  }

  let decrement = (() => {
    if (count > 1) {
      setcount(count - 1);
    } else {
      console.log("atleat one")
    }
  })

  let reset = (() => {
    if (count > 0) {
      setcount(count = 0);
    } else {
      console.log("atleat greater than 0")
    }
  })


  return (
    <>
      <h1>Counter App</h1>
      <h3>Count: {count}</h3>
      <div className='buuton_div'>

        <button onClick={increment} type="button">➕ Increment</button>
        <button onClick={decrement} type="button">➖ Decrement</button>
        <button onClick={reset} type="button">🔄️ Reset</button>

        {/* <Button_ button_name="➕ Increment" />
        <Button_ button_name="➖ Decrement" />
        <Button_ button_name="🔄️ Reset" /> */}
      </div>
    </>
  )
}

export default App
