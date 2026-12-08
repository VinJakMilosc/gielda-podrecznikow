import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
// import {podreczniki} from './dane.js'
// import {ogloszniea} from './components/KartaOgloszen.jsx'
import './App.css'



function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <h1 className="container py-4 text-center">Giełda podręczników</h1>
     <p className="conatiner py-4 text-center">Strona z giełdą podreczników</p>
    </>
  )
}

export default App
