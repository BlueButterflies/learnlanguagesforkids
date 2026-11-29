
import { Link } from 'react-router-dom';

const CategoryNotFound = ({ languageCode }) => {
    return (
        <section className="learning-not-found">

            <div
                className="learning-not-found-icon"
                aria-hidden="true"
            >
                🧭
            </div>

            <h1>Adventure not found</h1>

            <p>
                This learning adventure is not available yet.
                Let's discover something else!
            </p>

            <Link
                to={`/${languageCode}`}
                className="learning-category-button"
            >
                Back to learning
            </Link>

        </section>
    );
};

export default CategoryNotFound;
