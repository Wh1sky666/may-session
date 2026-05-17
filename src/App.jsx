import { Routes, Route } from 'react-router-dom'
import Nav from './components/Nav'
import Overview from './pages/Overview'
import Community from './pages/Community'
import Content from './pages/Content'
import Flows from './pages/Flows'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Nav />
      <div className="page-content">
        <Routes>
          <Route path="/" element={<Overview />} />
          <Route path="/community" element={<Community />} />
          <Route path="/content" element={<Content />} />
          <Route path="/flows" element={<Flows />} />
        </Routes>
      </div>
      <Footer />
    </>
  )
}
