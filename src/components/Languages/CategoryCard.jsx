
import { Link } from 'react-router-dom';

const CategoryCard = ({ category, languageCode }) => {
    return (
        <article
            className="learning-category-card"
            style={{ backgroundColor: category.color }}
        >
            <div
                className="learning-category-icon"
                aria-hidden="true"
            >
                {category.icon}
            </div>

            <h4 className="learning-category-title">
                {category.title}
            </h4>

            <Link
                to={`/${languageCode}/${category.id}`}
                className="learning-category-button"
                aria-label={`Start learning ${category.title}`}
            >
                Start learning
                <span aria-hidden="true">
                    {' \u2192'}
                </span>
            </Link>
        </article>
    );
};

export default CategoryCard;
