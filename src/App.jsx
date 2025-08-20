import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import gato from '/gatosonriente.jpg'

import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        
          <img src={gato} className="logo" alt="imagen del gato" />
      </div>
      <h1>Luis</h1>
      <h2>Ydler Jaramillo</h2>
      <h3>Aficiones:</h3>
      <ul>
        <li>La programación</li>
        <li>El deporte</li>
        <li>La música</li>
      </ul>
      <p className="read-the-docs">
        <a href="https://www.x.com/lydlerj" target="_blank">Sígueme en X.com</a>
      </p>
    </>
  )
}

export default App
