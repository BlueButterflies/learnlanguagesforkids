
const VocabularyCard = ({ item, color }) => {
    return (
        <article
            className="learning-item-card learning-vocabulary-card"
            style={{ backgroundColor: color }}
        >
            {item.icon && (
                <div
                    className="learning-vocabulary-icon"
                    aria-hidden="true"
                >
                    {item.icon}
                </div>
            )}

            <h2 className="learning-vocabulary-word">
                {item.word}
            </h2>
        </article>
    );
};

export default VocabularyCard;
