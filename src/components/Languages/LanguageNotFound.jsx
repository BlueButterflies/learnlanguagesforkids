
import { Link } from 'react-router-dom';

const LanguageNotFound = () => {
    return (
        <section className="learning-not-found">
            <div
                className="learning-not-found-icon"
                aria-hidden="true"
            >
                🌍
            </div>

            <h1>Language not available</h1>

            <p>
                This language is not available yet.
                Choose another language and keep exploring!
            </p>

            <Link
                to="/"
                className="learning-category-button"
            >
                Choose a language
            </Link>
        </section>
    );
};

export default LanguageNotFound;
