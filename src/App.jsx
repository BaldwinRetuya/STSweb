import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import History from './components/History'
import Analysis from './components/Analysis'
import Impact from './components/Impact'
import Solution from './components/Solution'
import Footer from './components/Footer'

function App() {
  return (
    <div className="app">
      <Navbar />
      <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/history" element={<History />} />
        <Route path="/analysis" element={<Analysis />} />
        <Route path="/impact" element={<Impact />} />
        <Route path="/solution" element={<Solution />} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App
