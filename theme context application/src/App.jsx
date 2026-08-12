import { useState } from 'react'

import './App.css'
import ContextProvider from './contexts/provider'
import Theme from './components/navbar'
import Home from './components/home'
import Service from './components/services'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <ContextProvider>
      <Theme/>
      <Home/>
     </ContextProvider>
    </>
  )
}

export default App
