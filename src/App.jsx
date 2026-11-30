import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import MainWebsite from './pages/MainWebsite'
import './App.css'
import Loader from './components/Loader'
import CustomCursor from './components/CustomCursor';
import GameDetails from './pages/GameDetails'
import FuturePlans from './pages/FuturePlans'
import DeveloperProfile from './pages/DeveloperProfile'

function App() {
  
  return (
    <>
      <CustomCursor />
      <Loader />
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/main" element={<MainWebsite />} />
          <Route path="/roadmap" element={<FuturePlans />} />
          <Route path="/developer" element={<DeveloperProfile />} />
          <Route path="/games/:slug" element={<GameDetails />} />
        </Routes>
      </Router>
    </>
  )
}

export default App
