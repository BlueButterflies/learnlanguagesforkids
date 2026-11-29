
import Navigation from './components/Navigation/Havigation';
import Footer from './components/Footer/Footer';
import { Routes, Route } from 'react-router-dom';

import './App.css';

import Contributing from './components/Footer/Contributing';
import License from './components/Footer/License';
import Privacy from './components/Footer/Privacy';
import Terms from './components/Footer/Terms';

import Home from './components/Home/Home';

// English
import EnglishHome from './components/Languages/En/Home';
import EnglishAlphabet from './components/Languages/En/Alphabet';
import EnglishAnimals from './components/Languages/En/Animals';

function App() {
  return (
    <div className="App">
      <Navigation />

      <div className="mt-5 mb-5"></div>

      <div className="container">
        <Routes>

          {/* Home */}
          <Route path="/" element={<Home />} />

          {/* English */}
          <Route path="/en" element={<EnglishHome />} />
          <Route path="/en/alphabet" element={<EnglishAlphabet />} />
          <Route path="/en/animals" element={<EnglishAnimals />} />

          {/* Footer */}
          <Route path="/contributing" element={<Contributing />} />
          <Route path="/license" element={<License />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />

        </Routes>

        <div className="mt-5 mb-5"></div>
      </div>

      <Footer />
    </div>
  );
}

export default App;
