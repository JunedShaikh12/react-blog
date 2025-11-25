import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Fruit from './Fruit'

function App() {
  const [count, setCount] = useState(0)

  const collegeName= ["AAA","BBB","CCC","DDD"];
  return (
    <>
     <Fruit name={collegeName}/>
    </>
  )
}

export default App
