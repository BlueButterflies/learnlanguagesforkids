
import { useRef, useEffect } from 'react';

import usePronunciation from '../../hooks/usePronunciation';
import AudioButton from './AudioButton';

const PronunciationCard = ({
    text,
    displayText = text,
    locale,
    direction = 'ltr',
    color,
    className = '',
    hoverEnabled = true,
    children
}) => {
    const hoverTimer = useRef(null);

    const {
        speak,
        isSpeaking,
        isAvailable
    } = usePronunciation(text, locale);

    const cancelHover = () => {
        if (hoverTimer.current !== null) {
            clearTimeout(hoverTimer.current);
            hoverTimer.current = null;
        }
    };

    const handlePointerEnter = (event) => {
        if (
            event.pointerType !== 'mouse' ||
            !hoverEnabled ||
            !isAvailable
        ) {
            return;
        }

        cancelHover();

        hoverTimer.current = setTimeout(() => {
            hoverTimer.current = null;
            speak();
        }, 250);
    };

    const handlePlay = () => {
        cancelHover();
        speak();
    };

    useEffect(() => {
        return () => {
            clearTimeout(hoverTimer.current);
        };
    }, [speak, hoverEnabled, isAvailable]);

    return (
        <article
            className={`learning-item-card ${className}`}
            style={{ backgroundColor: color }}
            onPointerEnter={handlePointerEnter}
            onPointerLeave={cancelHover}
        >
            {children}

            <AudioButton
                text={displayText}
                locale={locale}
                direction={direction}
                onPlay={handlePlay}
                isSpeaking={isSpeaking}
                disabled={!isAvailable}
            />
        </article>
    );
};

export default PronunciationCard;
