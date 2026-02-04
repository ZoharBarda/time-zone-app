import { BrowserRouter as Router, Link, Routes, Route } from 'react-router-dom'
import { useState, useEffect } from 'react'
import './App.css'
import { Home } from './components/Home'
import { Detail } from './components/Detail'
import { About } from './components/About'

function App() {
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('theme')
    return saved ? saved === 'dark' : false
  })

  useEffect(() => {
    localStorage.setItem('theme', isDark ? 'dark' : 'light')
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light')
  }, [isDark])

  return (
    <Router>
      <nav className="navbar">
        <Link to="/" className="nav-link">🏠 בית</Link>
        <Link to="/about" className="nav-link">ℹ️ אודות</Link>
        <button 
          className="theme-toggle" 
          onClick={() => setIsDark(!isDark)}
          title={isDark ? 'Light Mode' : 'Dark Mode'}
        >
          {isDark ? '☀️' : '🌙'}
        </button>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/detail/:city" element={<Detail />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </Router>
  )
}

export default App
