import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import AppImprimeTitulo from './components/E1A1'
import AppBoton from './components/E1A2'
import AppBotonyTarjeta from './components/E1A3'
import AppBoton3 from './components/E3/A'
import AppProducto from './components/E3/B'
import AppProductos from './components/E3/C'
import AppProducto3 from './components/E4/A'
import AppTexto from './components/E4/C'
import Contador from './components/E4/B'
import Contador2 from './components/E5/A'
import FormularioLogin from './components/E5/B'
import Interruptor from './components/E5/C'

function App() {
  const [count, setCount] = useState(0)

  return (

    <>
      
      
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <Interruptor/>
      <FormularioLogin/>
      <Contador2/>
      <AppTexto/>
      <AppProducto3/>
      <AppBoton3/>
      <AppProductos/>
      <AppProducto/>
      <AppImprimeTitulo/>
      <AppBoton/>
      <AppBotonyTarjeta/>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
