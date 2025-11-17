import { useState } from 'react'

import './App.css'
import { ThemeProvider } from './ThemeContext'
import { ThemeSwitcher } from './ThemeSwitcher'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <ThemeProvider>
        <ThemeSwitcher />
      </ThemeProvider>
    </>
  )
}

export default App
