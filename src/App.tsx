import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Home from './pages/Home'
import Product from './pages/Product'
import Technology from './pages/Technology'
import Research from './pages/Research'

function App() {
  return (
    <div className="min-h-screen bg-apple-bg">
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product" element={<Product />} />
        <Route path="/technology" element={<Technology />} />
        <Route path="/research" element={<Research />} />
      </Routes>
    </div>
  )
}

export default App