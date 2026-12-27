
import PronunciationCard from '../Audio/PronunciationCard';

import {
    getLanguageAttributes
} from '../../utils/languageAttributes';

const PhraseCard = ({
    item,
    color,
    locale,
    direction = 'ltr',
    hoverEnabled = true
}) => {

    return (

        <PronunciationCard
            text={item.pronunciation ?? item.phrase}
            displayText={item.phrase}
            locale={locale}
            direction={direction}
            color={color}
            className="learning-phrase-card"
            hoverEnabled={hoverEnabled}
        >

            {item.image ? (

                <img
                    className="learning-phrase-image"
                    src={item.image}
                    alt=""
                    loading="lazy"
                    decoding="async"
                />

            ) : item.icon ? (

                <div
                    className="learning-phrase-icon"
                    aria-hidden="true"
                >
                    {item.icon}
                </div>

            ) : null}

            <h2
                className="learning-phrase-text"
                {...getLanguageAttributes({
                    locale,
                    direction
                })}
            >
                {item.phrase}
            </h2>

        </PronunciationCard>

    );

};

export default PhraseCard;
