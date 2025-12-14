const now = new Date()

import { useState } from 'react'
import logo from '/vite.svg'

export default function Hedeer() {
  const [now, setNow ] = useState(new Date())

  setInterval( () => setNow(new Date), 1000)


  return (
     <header>
      <img src={logo} alt="React logo" />
        <h3>nene</h3>
        <span>час тут: {now.toLocaleTimeString()} </span>
      </header>
      )
}