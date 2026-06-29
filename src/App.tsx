import { useState } from 'react'
import Navbar from './Navbar'
import HeroSection from './HeroSection'
function App() {
  const [isDark, setIsDark] = useState(true)

  return (
    <div style = {{
     
      background: isDark ? '#111' : '#fff',
      color: isDark? '#fff': '#111'
    }}>
    
      <Navbar />
      <HeroSection />
      <div style = {{padding :'2rem'}}>
        
        <button onClick = {() => setIsDark(!isDark)}>
          {isDark ? 'Light mode' : 'Dark mode'}
        </button>
      </div>

      
    </div>
  )
}

export default App