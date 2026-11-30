
import PronunciationCard from '../Audio/PronunciationCard';

const VocabularyCard = ({
    item,
    color,
    locale,
    hoverEnabled
}) => {
    return (
        <PronunciationCard
            text={item.pronunciation ?? item.word}
            locale={locale}
            color={color}
            className="learning-vocabulary-card"
            hoverEnabled={hoverEnabled}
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
        </PronunciationCard>
    );
};

export default VocabularyCard;
