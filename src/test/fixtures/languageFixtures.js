
export const createLanguageFixtures = () => ({

    fr: {
        code: 'fr',
        locale: 'fr-FR',
        language: 'French',
        nativeName: 'Français',
        flag: '/flags/fr.svg',
        color: '#F5E9CE',
        direction: 'ltr',
        enabled: false,
        order: 2,

        categories: [
            {
                id: 'animals',
                title: 'Animals',
                type: 'vocabulary'
            }
        ],

        content: {
            animals: [
                {
                    id: 'dog',
                    word: 'Chien',
                    icon: '🐶'
                }
            ]
        }
    },

    ar: {
        code: 'ar',
        locale: 'ar-SA',
        language: 'Arabic',
        nativeName: 'العربية',
        flag: '/flags/ar.svg',
        color: '#E3EDDF',
        direction: 'rtl',
        enabled: true,
        order: 3,

        categories: [
            {
                id: 'greetings',
                title: 'Greetings',
                type: 'phrase'
            }
        ],

        content: {
            greetings: [
                {
                    id: 'hello',
                    phrase: 'مرحبا',
                    icon: '👋'
                }
            ]
        }
    },

    en: {
        code: 'en',
        locale: 'en-GB',
        language: 'English',
        nativeName: 'English',
        flag: '/flags/en.svg',
        color: '#DFEAF6',
        direction: 'ltr',
        enabled: true,
        order: 1,

        categories: [
            {
                id: 'alphabet',
                title: 'Alphabet',
                type: 'alphabet'
            },
            {
                id: 'animals',
                title: 'Animals',
                type: 'vocabulary'
            }
        ],

        content: {
            alphabet: [
                {
                    id: 'a',
                    letter: 'A',
                    lowercase: 'a'
                },
                {
                    id: 'b',
                    letter: 'B',
                    lowercase: 'b'
                }
            ],

            animals: [
                {
                    id: 'dog',
                    word: 'Dog',
                    icon: '🐶'
                },
                {
                    id: 'cat',
                    word: 'Cat',
                    icon: '🐱'
                },
                {
                    id: 'elephant',
                    word: 'Elephant',
                    icon: '🐘'
                }
            ]
        }
    }

});
