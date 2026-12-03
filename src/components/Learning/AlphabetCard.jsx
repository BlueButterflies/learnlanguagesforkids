
import PronunciationCard from '../Audio/PronunciationCard';

import {
    getLanguageAttributes
} from '../../utils/languageAttributes';

const AlphabetCard = ({
    item,
    color,
    locale,
    direction = 'ltr',
    hoverEnabled = true
}) => {

    const languageAttributes = getLanguageAttributes({
        locale,
        direction
    });

    return (

        <PronunciationCard
    text={item.pronunciation ?? item.letter}
    displayText={item.letter}
    locale={locale}
    direction={direction}
    color={color}
    className="learning-alphabet-card"
    hoverEnabled={hoverEnabled}
>

            <span
                className="learning-uppercase"
                {...languageAttributes}
            >
                {item.letter}
            </span>

            {item.lowercase && (

                <span
                    className="learning-lowercase"
                    {...languageAttributes}
                >
                    {item.lowercase}
                </span>

            )}

        </PronunciationCard>

    );

};

export default AlphabetCard;
