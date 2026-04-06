import React from 'react'
import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import './App.css'
import { Increment, Decrement, IncrementByValue, Reset } from './Redux/CounterSlice'

function App() {
  
  //const [counter, setCounter] = useState(0)
  const counter = useSelector((OurStore) => OurStore.Counter.value)
  const dispatch = useDispatch();

  return (
    <>
     <h1>Hello, World!</h1>
     <h2>Counter Value : {counter} </h2>
     <div className='flex m-3 p-4 gap-6'>
        <button onClick={() => dispatch(Increment())}>Increment</button>
        <button onClick={() => dispatch(Decrement())}>Decrement</button>
        <button onClick={() => dispatch(IncrementByValue(5))}>Increment by 5</button>
        <button onClick={() => dispatch(Reset())}>Reset</button>

     </div>
     
    </>
  )
}

export default App
