
import './Audio.css';

const AudioButton = ({
    text,
    onPlay,
    isSpeaking = false,
    disabled = false
}) => {
    return (
        <button
            type="button"
            className={`learning-audio-button ${
                isSpeaking ? 'is-speaking' : ''
            }`}
            onClick={onPlay}
            disabled={disabled}
            aria-label={`Listen to ${text}`}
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
            >
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
            </svg>

            <span>Listen</span>
        </button>
    );
};

export default AudioButton;
