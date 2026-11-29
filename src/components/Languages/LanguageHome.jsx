
import { Link, useParams } from 'react-router-dom';

import {
    getLanguage,
    getLanguageMetadata
} from '../Data/languages';

import CategoryCard from './CategoryCard';
import LanguageNotFound from './LanguageNotFound';

import './Languages.css';

const LanguageHome = () => {
    const { language: languageCode } = useParams();

    const language = getLanguage(languageCode);

    if (!language) {
        return <LanguageNotFound />;
    }

    const languageInfo = getLanguageMetadata(languageCode);

    return (
        <main className="learning-language-page">

            <Link
                to="/"
                className="learning-back-link"
            >
                ← All languages
            </Link>

            <header className="learning-language-hero">

                {languageInfo?.flag && (
                    <img
                        src={languageInfo.flag}
                        alt=""
                        className="learning-language-flag"
                    />
                )}

                <h1>{language.title}</h1>

                <p>{language.description}</p>

            </header>

            <section className="learning-categories">

                <h2>Let's learn!</h2>

                <div className="learning-categories-grid">

                    {language.categories.map(category => (
                        <CategoryCard
                            key={category.id}
                            category={category}
                            languageCode={languageCode}
                        />
                    ))}

                </div>

            </section>

            {language.stories && (
                <section className="learning-stories-section">

                    <h2>Story time</h2>

                    <article
                        className="learning-stories-card"
                        style={{
                            backgroundColor: language.stories.color
                        }}
                    >
                        <div
                            className="learning-stories-icon"
                            aria-hidden="true"
                        >
                            {language.stories.icon}
                        </div>

                        <div className="learning-stories-content">

                            <h3>{language.stories.title}</h3>

                            <p>{language.stories.description}</p>

                            {language.stories.available ? (
                                <Link
                                    to={`/${languageCode}/stories`}
                                    className="learning-category-button"
                                >
                                    Explore stories
                                </Link>
                            ) : (
                                <span className="learning-stories-coming-soon">
                                    Coming soon
                                </span>
                            )}

                        </div>

                    </article>

                </section>
            )}

        </main>
    );
};

export default LanguageHome;
