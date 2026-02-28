import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Services from './pages/Services';
import Pricing from './pages/Pricing';
import About from './pages/About';
import Contact from './pages/Contact';

function App() {
  return (
    <Router>
      {/* --- Navigation Menu --- */}
      <nav style={{ padding: '20px', background: '#333', color: '#fff' }}>
        <ul style={{ display: 'flex', gap: '20px', listStyle: 'none' }}>
          <li><Link to="/" style={{ color: 'white' }}>Home</Link></li>
          <li><Link to="/services" style={{ color: 'white' }}>Services</Link></li>
          <li><Link to="/pricing" style={{ color: 'white' }}>Pricing</Link></li>
          <li><Link to="/about" style={{ color: 'white' }}>About</Link></li>
          <li><Link to="/contact" style={{ color: 'white' }}>FAQ & Contact</Link></li>
        </ul>
      </nav>

      {/* --- Page Content Switcher --- */}
      <div style={{ padding: '20px' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;