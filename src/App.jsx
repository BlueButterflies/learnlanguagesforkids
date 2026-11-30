
import Navigation from './components/Navigation/Havigation';
import Footer from './components/Footer/Footer';

import { Routes, Route } from 'react-router-dom';

import './App.css';

import Contributing from './components/Footer/Contributing';
import License from './components/Footer/License';
import Privacy from './components/Footer/Privacy';
import Terms from './components/Footer/Terms';

import Home from './components/Home/Home';

import LanguageHome from './components/Languages/LanguageHome';
import CategoryPage from './components/Learning/CategoryPage';
import LanguageNotFound from './components/Languages/LanguageNotFound';
import AudioRouteCleanup from './components/Audio/AudioRouteCleanup';

function App() {
    return (
        <div className="App">

            <Navigation />
            <AudioRouteCleanup />
            <div className="mt-5 mb-5"></div>

            <div className="container">

                <Routes>

                    {/* Home */}
                    <Route path="/" element={<Home />} />

                    {/* Footer pages */}
                    <Route
                        path="/contributing"
                        element={<Contributing />}
                    />

                    <Route
                        path="/license"
                        element={<License />}
                    />

                    <Route
                        path="/privacy"
                        element={<Privacy />}
                    />

                    <Route
                        path="/terms"
                        element={<Terms />}
                    />

                    {/* Universal language routes */}
                    <Route
                        path="/:language"
                        element={<LanguageHome />}
                    />

                    <Route
                        path="/:language/:category"
                        element={<CategoryPage />}
                    />

                    {/* Fallback */}
                    <Route
                        path="*"
                        element={<LanguageNotFound />}
                    />

                </Routes>

                <div className="mt-5 mb-5"></div>

            </div>

            <Footer />

        </div>
    );
}

export default App;
