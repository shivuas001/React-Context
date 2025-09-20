import React, { useState } from 'react'
import CounterContext from './CounterContext'

const CounterContextProvider = ({children}) => {

const [count, setCount] = useState(0);

const increase = ()=>{
    setCount(count++)
}
const decrease = ()=>{
    setCount(count--)
}


  return (
    <CounterContext.Provider value={{count, increase, decrease}}>
         {children}
    </CounterContext.Provider>
  )
}

export default CounterContextProvider