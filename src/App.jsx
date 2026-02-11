import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Selector from './Selector.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className='justify-items-center text-center min-h-screen '>
      <Selector />
    </div>
  )
}

export default App
