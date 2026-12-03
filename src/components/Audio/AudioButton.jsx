
import { useId } from 'react';

import {
    getLanguageAttributes
} from '../../utils/languageAttributes';

import './Audio.css';

const AudioButton = ({
    text,
    locale,
    direction = 'ltr',
    onPlay,
    isSpeaking = false,
    disabled = false
}) => {

    const labelId = useId();
    const prefixId = useId();
    const textId = useId();
    const statusId = useId();

const statusText = disabled
    ? 'Audio unavailable'
    : isSpeaking
        ? 'Playing…'
        : '';

    const languageAttributes = getLanguageAttributes({
        locale,
        direction
    });

    return (
        <div className="learning-audio-control">
        <button
            type="button"
            className={`learning-audio-button ${
                isSpeaking ? 'is-speaking' : ''
            }`}
            onClick={onPlay}
            disabled={disabled}
            aria-labelledby={`${labelId} ${prefixId} ${textId}`}
            aria-describedby={statusText ? statusId : undefined}
        >
            <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                focusable="false"
            >
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
            </svg>

            <span id={labelId} lang="en" dir="ltr">
                Listen
            </span>

            <span id={prefixId} lang="en" dir="ltr" hidden>
                to
            </span>

            <span
                id={textId}
                {...languageAttributes}
                hidden
            >
                {text}
            </span>

        </button>
                <span
            id={statusId}
            className="learning-audio-status"
            lang="en"
            dir="ltr"
        >
            {statusText}
        </span>
    </div>
    );
};

export default AudioButton;
