import React from 'react'
import Header from '../Helpers/Header'
import Footer from '../Helpers/Footer'
import { useDispatch, useSelector } from 'react-redux'
import { decrementCounter, decrementCounter1, decrementCounter2, incrementCounter, incrementCounter1, incrementCounter2, resetCounter, resetCounter1, resetCounter2 } from '../Redux/counterSlice'

const Counter = () => {
    const counter = useSelector((state) => state.counter.counter)
    const counter1 = useSelector((state) => state.counter.counter1)
    const counter2 = useSelector((state) => state.counter.counter2)
    const dispatch = useDispatch()
  return (
    <React.Fragment>
        <Header/>
        <div>
            <h2>Counter : {counter}</h2>
            <button onClick={()=> dispatch(incrementCounter())}>Increment</button>
            <button onClick={()=> dispatch(decrementCounter())}>Decrement</button>
            <button onClick={()=> dispatch(resetCounter())}>Reset</button>
        </div>
        <hr />
        <div>
            <h2>Counter1 : {counter1}</h2>
            <button onClick={()=> dispatch(incrementCounter1(5))}>Increment1</button>
            <button onClick={()=> dispatch(decrementCounter1(5))}>Decrement1</button>
            <button onClick={()=> dispatch(resetCounter1(0))}>Reset1</button>
        </div>
        <hr />
        <div>
            <h2>Counter2 : {counter2}</h2>
            <button onClick={()=> dispatch(incrementCounter2(10))}>Increment2</button>
            <button onClick={()=> dispatch(decrementCounter2(10))}>Decrement2</button>
            <button onClick={()=> dispatch(resetCounter2(0))}>Reset2</button>
        </div>
        <Footer />
    </React.Fragment>
  )
}

export default Counter