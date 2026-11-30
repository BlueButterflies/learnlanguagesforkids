
import { useId } from 'react';
import './Audio.css';

const AudioSettings = ({
    hoverEnabled,
    onHoverChange
}) => {
    const descriptionId = useId();

    return (
        <div className="learning-audio-settings">

            <div className="learning-audio-settings-icon"
                aria-hidden="true">
                🔊
            </div>

            <div className="learning-audio-settings-content">

                <span className="learning-audio-settings-title">
                    Auto pronunciation
                </span>

                <p id={descriptionId}>
                    {hoverEnabled
                        ? 'Hover over a card to listen'
                        : 'Use the Listen button to hear a word'
                    }
                </p>

            </div>

            <button
                type="button"
                role="switch"
                aria-checked={hoverEnabled}
                aria-label="Auto pronunciation"
                aria-describedby={descriptionId}
                className={`learning-audio-switch ${
                    hoverEnabled ? 'is-enabled' : ''
                }`}
                onClick={() => onHoverChange(!hoverEnabled)}
            >
                <span
                    className="learning-audio-switch-thumb"
                    aria-hidden="true"
                />
            </button>

        </div>
    );
};

export default AudioSettings;
