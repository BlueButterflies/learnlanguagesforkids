
export const createLearningFixtures = () => ({

    language: {
        code: 'en',
        locale: 'en-GB',
        language: 'English',
        nativeName: 'English',
        direction: 'ltr',
        enabled: true
    },

    categories: {

        alphabet: {
            id: 'alphabet',
            title: 'Alphabet',
            type: 'alphabet',
            icon: '🔤',
            color: '#DFEAF6',
            groupId: 'foundations'
        },

        animals: {
            id: 'animals',
            title: 'Animals',
            type: 'vocabulary',
            icon: '🐶',
            color: '#E3EDDF',
            groupId: 'nature'
        },

        greetings: {
            id: 'greetings',
            title: 'Greetings',
            type: 'phrase',
            icon: '👋',
            color: '#F2E0E5',
            groupId: 'communication'
        }

    },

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
                lowercase: 'b',
                level: 1
            },
            {
                id: 'c',
                letter: 'C',
                lowercase: 'c',
                level: 1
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
                icon: '🐱',
                level: 1
            },
            {
                id: 'rabbit',
                word: 'Rabbit',
                icon: '🐰',
                level: 1
            },
            {
                id: 'elephant',
                word: 'Elephant',
                icon: '🐘',
                level: 2
            },
            {
                id: 'butterfly',
                word: 'Butterfly',
                icon: '🦋',
                level: 2
            },
            {
                id: 'chameleon',
                word: 'Chameleon',
                icon: '🦎',
                level: 3
            }
        ],

        greetings: [
            {
                id: 'hello',
                phrase: 'Hello!',
                icon: '👋',
                level: 1
            },
            {
                id: 'good-morning',
                phrase: 'Good morning!',
                icon: '☀️',
                level: 1
            },
            {
                id: 'how-are-you',
                phrase: 'How are you?',
                level: 2
            },
            {
                id: 'nice-to-meet-you',
                phrase: 'Nice to meet you!',
                level: 4
            }
        ]

    }

});
