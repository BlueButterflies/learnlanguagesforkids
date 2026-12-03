
import { useId } from 'react';
import CategoryCard from './CategoryCard';

const LearningGroup = ({ group, languageCode }) => {

    const headingId = useId();

    if (!group?.categories?.length) {
        return null;
    }

    const categoryCount = group.categories.length;

    return (
        <section
            className="learning-group"
            aria-labelledby={headingId}
        >
            <header className="learning-group-header">

                <div
                    className="learning-group-icon"
                    style={{ backgroundColor: group.color }}
                    aria-hidden="true"
                >
                    {group.icon}
                </div>

                <div className="learning-group-heading">

                    <h3
                        id={headingId}
                        className="learning-group-title"
                    >
                        {group.title}
                    </h3>

                    <p className="learning-group-description">
                        {categoryCount}{' '}
                        {categoryCount === 1
                            ? 'adventure'
                            : 'adventures'}
                    </p>

                </div>

            </header>

            <div className="learning-categories-grid">

                {group.categories.map(category => (
                    <CategoryCard
                        key={category.id}
                        category={category}
                        languageCode={languageCode}
                    />
                ))}

            </div>

        </section>
    );
};

export default LearningGroup;
