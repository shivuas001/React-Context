import React from 'react'
import Display from './components/Display'
import Buttons from './components/Buttons'
import CounterContext from './context/CounterContext'

const App = () => {
  return (
    <>
    <h1>Counter App</h1>

    <CounterContext.Provider>
      <Display />
      <Buttons />
    </CounterContext.Provider>
    </>
  )
}

export default App