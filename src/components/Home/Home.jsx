
import Hero from './Hero';
import LanguageCard from './LanguageCard';

import Data from '../Data/dataChoiceLanguage.json';

import './Home.css';

const Home = () => {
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

                    {Data.map(language => (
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
