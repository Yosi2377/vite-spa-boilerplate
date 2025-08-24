import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import BrainWaveBackground from './components/BrainWaveBackground'
import NeuralNetwork from './components/NeuralNetwork'
import Home from './pages/Home'
import Product from './pages/Product'
import Technology from './pages/Technology'
import Research from './pages/Research'

function App() {
  return (
    <div className="min-h-screen bg-apple-bg relative">
      <BrainWaveBackground />
      <NeuralNetwork />
      <div className="relative z-10">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/product" element={<Product />} />
          <Route path="/technology" element={<Technology />} />
          <Route path="/research" element={<Research />} />
        </Routes>
      </div>
    </div>
  )
}

export default App