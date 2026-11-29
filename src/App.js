import Navigation from './components/Navigation/Havigation';
import Footer from "./components/Footer/Footer";
import { Routes, Route } from 'react-router-dom';

import './App.css';

import Contributing from './components/Footer/Contributing'
import License from './components/Footer/License';
import Privacy from './components/Footer/Privacy';
import Terms from './components/Footer/Terms';

import Home from './components/Home/Home';
import EnglishHome from './components/Languages/En/Home';

function App() {
  return (
    <div className="App">
      <Navigation /> 
      <div className="mt-5 mb-5"></div>
      <div className="container">
        {/**Home section */}
        <Routes>
          <Route path='/' element={<Home />} />
        </Routes>
        {/**Home language chosen section*/}
        
        <Routes>

        </Routes>
        {/**Footer section */}
        <Routes>
          <Route path='/contributing' element={<Contributing />} />
          <Route path='/license' element={<License />} />
          <Route path='/privacy' element={<Privacy />} />
          <Route path='/terms' element={<Terms />} />
        </Routes>

        <div className="mt-5 mb-5"></div>
      </div>
        <Footer />
      
    </div>
  );
}

export default App;
