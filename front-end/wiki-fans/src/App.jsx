// Removi o useState que não estava sendo usado
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Home from './pages/Home.jsx'
import Footer from './components/Footer.jsx'
import Header from './components/Header.jsx'

import Detalhes from './pages/PersonagensDetails.jsx'

import { SearchProvider } from './contexts/SearchContext.jsx'

import './App.css'

function App() {

  return (
    <SearchProvider>
      <BrowserRouter>

        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/personagem/:id" element={<Detalhes />} />
        </Routes>
        <Footer />

      </BrowserRouter >
    </SearchProvider>
  )
}

export default App
