
import { useId } from 'react';

const LearningLevelSelector = ({
    levels = [],
    selectedLevel,
    onLevelChange
}) => {

    const headingId = useId();

    if (levels.length <= 1) {
        return null;
    }

    return (
        <section
            className="learning-level-selector"
            aria-labelledby={headingId}
        >

            <header className="learning-level-header">

                <h2 id={headingId}>
                    Choose your level
                </h2>

                <p>Learn at your own pace.</p>

            </header>

            <div className="learning-level-grid">

                {levels.map(level => {

                    const isSelected =
                        selectedLevel === level.level;

                    return (
                        <button
                            key={level.id}
                            type="button"
                            className={
                                `learning-level-card ${
                                    isSelected
                                        ? 'is-selected'
                                        : ''
                                }`
                            }
                            style={{
                                backgroundColor: level.color
                            }}
                            aria-pressed={isSelected}
                            onClick={() =>
                                onLevelChange(level.level)
                            }
                        >

                            {isSelected && (
                                <span
                                    className="learning-level-check"
                                    aria-hidden="true"
                                >
                                    ✓
                                </span>
                            )}

                            <span
                                className="learning-level-icon"
                                aria-hidden="true"
                            >
                                {level.icon}
                            </span>

                            <span className="learning-level-number">
                                Level {level.level}
                            </span>

                            <span className="learning-level-title">
                                {level.title}
                            </span>

                            <span className="learning-level-count">
                                {level.itemCount}{' '}
                                {level.itemCount === 1
                                    ? 'item'
                                    : 'items'}
                            </span>

                        </button>
                    );
                })}

            </div>

        </section>
    );
};

export default LearningLevelSelector;
