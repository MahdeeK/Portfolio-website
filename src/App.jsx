import { ReactLenis } from 'lenis/dist/lenis-react';
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import ScrollToTop from './components/ScrollToTop.jsx';
import Homepage from './Homepage.jsx';
import Aboutpage from './Aboutpage.jsx';
import Resumepage from './Resumepage.jsx';
import BMW from './BMW.jsx';
import Portfolio from './Portfolio.jsx';
import Rocksteady from './Rocksteady.jsx';
import Receiptly from './Receiptly.jsx';
import Pokedex from './Pokedex.jsx';
import Crowdless from './Crowdless.jsx';

if (typeof window !== 'undefined' && 'scrollRestoration' in history) {
  history.scrollRestoration = 'manual';
}

function App() {
  return (
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <ReactLenis root>
          <ScrollToTop />
          <Routes>
            <Route path='/' element={<Homepage />} />
            <Route path='/about' element={<Aboutpage />} />
            <Route path='/resume' element={<Resumepage />} />
            <Route path='/project1' element={<Crowdless />} />
            <Route path='/project2' element={<BMW />} />
            <Route path='/project3' element={<Portfolio />} />
            <Route path='/project4' element={<Rocksteady />} />
            <Route path='/project5' element={<Receiptly />} />
            <Route path='/project6' element={<Pokedex />} />
            {/* <Route path='/project6' element={<ProjectSix />} /> */}
          </Routes>
        </ReactLenis>
      </BrowserRouter>
  )
}

export default App
