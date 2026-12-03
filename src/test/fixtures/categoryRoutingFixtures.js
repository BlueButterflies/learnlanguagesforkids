
import { createLearningFixtures } from './learningFixtures';

export const createCategoryRoutingFixtures = () => {

    const fixtures = createLearningFixtures();

    return {

        en: {
            ...fixtures.language,
            categories: Object.values(fixtures.categories),
            content: fixtures.content
        },

        fr: {
            code: 'fr',
            locale: 'fr-FR',
            language: 'French',
            nativeName: 'Français',
            direction: 'ltr',
            enabled: true,

            categories: [
                {
                    ...fixtures.categories.animals
                }
            ],

            content: {
                animals: [
                    {
                        id: 'dog',
                        word: 'Chien',
                        icon: '🐶',
                        level: 1
                    },
                    {
                        id: 'cat',
                        word: 'Chat',
                        icon: '🐱',
                        level: 1
                    },
                    {
                        id: 'butterfly',
                        word: 'Papillon',
                        icon: '🦋',
                        level: 2
                    }
                ]
            }
        },

        it: {
            code: 'it',
            locale: 'it-IT',
            language: 'Italian',
            nativeName: 'Italiano',
            enabled: false,
            categories: [],
            content: {}
        }

    };

};
