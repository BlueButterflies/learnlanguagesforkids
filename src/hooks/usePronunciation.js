
import { useState, useEffect, useCallback } from 'react';
import { useSpeech } from 'react-text-to-speech';

import { selectVoice } from '../utils/voiceSelector';

const usePronunciation = (text, locale = 'en-GB') => {
    const [voice, setVoice] = useState(null);

    const isSupported =
        typeof window !== 'undefined' &&
        'speechSynthesis' in window;

    useEffect(() => {
        if (!isSupported) {
            return;
        }

        const synthesis = window.speechSynthesis;

        const updateVoices = () => {
            const voices = synthesis.getVoices();

            setVoice(selectVoice(voices, locale));
        };

        updateVoices();

        synthesis.addEventListener(
            'voiceschanged',
            updateVoices
        );

        return () => {
            synthesis.removeEventListener(
                'voiceschanged',
                updateVoices
            );
        };

    }, [locale, isSupported]);

    const {
        start,
        stop,
        speechStatus
    } = useSpeech({
        text,
        lang: locale,
        voiceURI: voice?.voiceURI,
        rate: 0.8,
        pitch: 1,
        volume: 1,
        autoPlay: false,
        stableText: true,
        preserveUtteranceQueue: false
    });

    const speak = useCallback(() => {
        if (!isSupported || !text || !voice) {
            return;
        }

        start();

    }, [start, text, voice, isSupported]);

    return {
        speak,
        stop,
        voice,
        isSupported,
        isAvailable: isSupported && Boolean(voice),
        isSpeaking: speechStatus === 'started'
    };
};

export default usePronunciation;
