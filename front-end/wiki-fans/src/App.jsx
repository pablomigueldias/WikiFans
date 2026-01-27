import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Home from './pages/Home.jsx'
import Footer from './components/Footer.jsx'
import Header from './components/Header.jsx'

import Detalhes from './pages/PersonagensDetails.jsx'


import { SearchProvider } from './contexts/SearchContext.jsx'
import { LanguageProvider } from './contexts/LanguageContext.jsx'

import './App.css'

function App() {
  return (

    <LanguageProvider>
      <SearchProvider>
        <BrowserRouter>
          <Header />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/personagem/:id" element={<Detalhes />} />
          </Routes>
          <Footer />
        </BrowserRouter>
      </SearchProvider>
    </LanguageProvider>
  )
}

export default App