
import { useState, useEffect } from 'react';

const STORAGE_KEY =
    'learnlanguagesforkids.audioPreferences';

const readHoverPreference = () => {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);

        if (!saved) {
            return true;
        }

        const preferences = JSON.parse(saved);

        return typeof preferences?.hoverEnabled === 'boolean'
            ? preferences.hoverEnabled
            : true;

    } catch {
        return true;
    }
};

const useAudioPreferences = () => {
    const [hoverEnabled, setHoverEnabled] = useState(
        readHoverPreference
    );

    useEffect(() => {
        try {
            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify({
                    hoverEnabled
                })
            );
        } catch {
            // Audio remains usable without localStorage.
        }
    }, [hoverEnabled]);

    return {
        hoverEnabled,
        setHoverEnabled
    };
};

export default useAudioPreferences;
