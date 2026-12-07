
import PronunciationCard from '../Audio/PronunciationCard';
import ShapeIcon from './ShapeIcon';
import CountingIcon from './CountingIcon';
import { getLanguageAttributes } from '../../utils/languageAttributes';

const flagImages = import.meta.glob(
    '/node_modules/flag-icons/flags/4x3/*.svg',
    {
        eager: true,
        query: '?url',
        import: 'default'
    }
);

const getFlagImage = (icon) => {
    if (
        typeof icon !== 'string' ||
        !/^[\u{1F1E6}-\u{1F1FF}]{2}$/u.test(icon)
    ) {
        return null;
    }

    const countryCode = Array.from(icon)
        .map(character =>
            String.fromCharCode(
                character.codePointAt(0) - 0x1F1E6 + 97
            )
        )
        .join('');

    return flagImages[
        `/node_modules/flag-icons/flags/4x3/${countryCode}.svg`
    ] ?? null;
};

const VocabularyCard = ({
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

    const flagImage = getFlagImage(item.icon);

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
            {item.counting ? (
                <CountingIcon counting={item.counting} />
            ) : item.shape ? (
                <ShapeIcon shape={item.shape} />
            ) : item.color ? (
                <div
                    className="learning-color-swatch"
                    style={{ backgroundColor: item.color }}
                    aria-hidden="true"
                />
            ) : item.image ? (
                <img
                    className="learning-vocabulary-image"
                    src={item.image}
                    alt=""
                    loading="lazy"
                    decoding="async"
                />
            ) : flagImage ? (
                <img
                    className="learning-vocabulary-image learning-country-flag"
                    src={flagImage}
                    alt=""
                    loading="lazy"
                    decoding="async"
                />
            ) : item.icon ? (
                <div
                    className="learning-vocabulary-icon"
                    aria-hidden="true"
                >
                    {item.icon}
                </div>
            ) : null}

            <h2
                className="learning-vocabulary-word"
                {...languageAttributes}
            >
                {item.word}
            </h2>
        </PronunciationCard>
    );
};

export default VocabularyCard;
