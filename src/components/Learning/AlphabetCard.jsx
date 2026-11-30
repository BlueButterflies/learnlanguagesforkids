
import PronunciationCard from '../Audio/PronunciationCard';

const AlphabetCard = ({
    item,
    color,
    locale,
    hoverEnabled
}) => {
    return (
        <PronunciationCard
            text={item.pronunciation ?? item.letter}
            locale={locale}
            color={color}
            className="learning-alphabet-card"
            hoverEnabled={hoverEnabled}
        >
            <span className="learning-uppercase">
                {item.letter}
            </span>

            <span className="learning-lowercase">
                {item.lowercase}
            </span>
        </PronunciationCard>
    );
};

export default AlphabetCard;
