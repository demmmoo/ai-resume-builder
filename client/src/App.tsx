import { HashRouter, Routes, Route } from 'react-router-dom'
import { ResumeProvider } from './context/ResumeContext'
import Home from './pages/Home'
import Builder from './pages/Builder'
import Preview from './pages/Preview'

function App() {
  return (
    <ResumeProvider>
      <HashRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/create" element={<Builder />} />
          <Route path="/preview" element={<Preview />} />
        </Routes>
      </HashRouter>
    </ResumeProvider>
  )
}

export default App
