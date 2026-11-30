
const preferredFemaleVoices = {
    en: [
        'Google UK English Female',
        'Microsoft Sonia',
        'Microsoft Hazel',
        'Microsoft Zira',
        'Samantha',
        'Serena',
        'Kate'
    ],

    bg: [
        'Microsoft Kalina',
        'Kalina'
    ],

    it: [
        'Microsoft Elsa',
        'Microsoft Isabella',
        'Alice',
        'Federica'
    ],

    de: [
        'Microsoft Katja',
        'Microsoft Hedda',
        'Anna',
        'Petra'
    ]
};

const normalizeLocale = (locale = '') => {
    return locale.toLowerCase().replace(/_/g, '-');
};

export const selectVoice = (voices = [], locale = 'en-GB') => {
    const targetLocale = normalizeLocale(locale);
    const languageCode = targetLocale.split('-')[0];

    const matchingVoices = voices.filter(voice =>
        normalizeLocale(voice.lang).split('-')[0] === languageCode
    );

    if (matchingVoices.length === 0) {
        return null;
    }

    const preferredNames =
        preferredFemaleVoices[languageCode] ?? [];

    const scoreVoice = (voice) => {
        let score = 0;

        const name = voice.name.toLowerCase();

        const preferredIndex = preferredNames.findIndex(
            preferredName =>
                name.includes(preferredName.toLowerCase())
        );

        // Prefer known female voices
        if (preferredIndex !== -1) {
            score += 1000;
            score += Math.max(0, 50 - preferredIndex * 10);
        }

        // Prefer the correct regional accent
        if (normalizeLocale(voice.lang) === targetLocale) {
            score += 500;
        }

        // Prefer local voices when possible
        if (voice.localService) {
            score += 100;
        }

        if (voice.default) {
            score += 5;
        }

        return score;
    };

    return [...matchingVoices].sort(
        (a, b) => scoreVoice(b) - scoreVoice(a)
    )[0];
};
