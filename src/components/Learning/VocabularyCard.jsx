
import PronunciationCard from '../Audio/PronunciationCard';

import {
    getLanguageAttributes
} from '../../utils/languageAttributes';

const VocabularyCard = ({
    item,
    color,
    locale,
    direction = 'ltr',
    hoverEnabled = true
}) => {

    return (

        <PronunciationCard
    text={item.pronunciation ?? item.word}
    displayText={item.word}
    locale={locale}
    direction={direction}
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

            <h2
                className="learning-vocabulary-word"
                {...getLanguageAttributes({
                    locale,
                    direction
                })}
            >
                {item.word}
            </h2>

        </PronunciationCard>

    );

};

export default VocabularyCard;
