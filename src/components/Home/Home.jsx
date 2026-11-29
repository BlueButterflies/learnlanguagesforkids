
import Hero from './Hero';
import LanguageCard from './LanguageCard';

import { getLanguages } from '../Data/languages';

import './Home.css';

const Home = () => {
    const languages = getLanguages();

    return (
        <main className="learning-home">

            <Hero />

            <section
                id="choose-language"
                className="language-section"
                aria-labelledby="language-heading"
            >

                <div className="section-heading">
                    <h2 id="language-heading">
                        Choose your language
                    </h2>

                    <p>
                        A new adventure begins with a language.
                    </p>
                </div>

                <div className="language-grid">

                    {languages.map(language => (
                        <LanguageCard
                            key={language.id}
                            language={language}
                        />
                    ))}

                </div>

            </section>

            <div className="learning-message">
                <span aria-hidden="true">❤️</span>
                Free forever. Made for curious little minds.
            </div>

        </main>
    );
};

export default Home;
