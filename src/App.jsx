import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import TextBox from './TextBox/TextBox'
import Counter from './Counter/Counter'

function App() {
  return(
    <div>
      <TextBox/>
      <Counter/>
    </div>
  )
}

export default App
