import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Footer from './components/Footer.jsx'
import Header from './components/Header.jsx'
import PersonagensDetails from './pages/PersonagensDetails.jsx'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/personagem/:id" element={<PersonagensDetails />} />
      </Routes>
      <Footer />
    </BrowserRouter >
  )
}

export default App
