
import fs from 'node:fs';
import path from 'node:path';

export const writeJson = (filePath, data) => {

    fs.mkdirSync(
        path.dirname(filePath),
        { recursive: true }
    );

    fs.writeFileSync(
        filePath,
        JSON.stringify(data, null, 4) + '\n',
        'utf8'
    );
};

export const createLanguageConfig = ({
    code = 'en',
    locale = 'en-GB',
    language = 'English',
    nativeName = language,
    direction = 'ltr',
    enabled = false,
    order = 999,
    color = '#DFEAF6'
} = {}) => ({

    code,
    locale,
    language,
    nativeName,

    title: `Learn ${language}`,

    description: 'Choose your next adventure.',

    flag: `/flags/${code}.svg`,

    color,
    direction,
    enabled,
    order,

    stories: {
        title: 'Fairy Tales',
        description: `Discover magical stories in ${language}.`,
        icon: '📖',
        color: '#E7E8FA',
        available: false
    }
});

export const writeLanguageFixture = (
    languagesDirectory,
    configuration,
    content = {}
) => {

    const languageDirectory = path.join(
        languagesDirectory,
        configuration.code
    );

    fs.mkdirSync(
        languageDirectory,
        { recursive: true }
    );

    writeJson(
        path.join(languageDirectory, 'language.json'),
        configuration
    );

    Object.entries(content).forEach(
        ([categoryId, items]) => {

            writeJson(
                path.join(
                    languageDirectory,
                    `${categoryId}.json`
                ),
                items
            );
        }
    );

    return languageDirectory;
};

export const createContentFixtures = (
    sourceDataDirectory,
    targetDataDirectory
) => {

    fs.mkdirSync(
        targetDataDirectory,
        { recursive: true }
    );

    fs.cpSync(
        path.join(sourceDataDirectory, 'schemas'),
        path.join(targetDataDirectory, 'schemas'),
        { recursive: true }
    );

    fs.cpSync(
        path.join(sourceDataDirectory, 'curriculum'),
        path.join(targetDataDirectory, 'curriculum'),
        { recursive: true }
    );

    const languagesDirectory = path.join(
        targetDataDirectory,
        'languages'
    );

    fs.mkdirSync(
        languagesDirectory,
        { recursive: true }
    );

    writeLanguageFixture(
        languagesDirectory,

        createLanguageConfig({
            code: 'en',
            locale: 'en-GB',
            language: 'English',
            enabled: true,
            order: 1
        }),

        {
            alphabet: [
                {
                    id: 'a',
                    letter: 'A',
                    lowercase: 'a',
                    level: 1
                },
                {
                    id: 'b',
                    letter: 'B',
                    lowercase: 'b',
                    level: 1
                }
            ],

            animals: [
                {
                    id: 'dog',
                    word: 'Dog',
                    icon: '🐶',
                    level: 1
                },
                {
                    id: 'cat',
                    word: 'Cat',
                    icon: '🐱',
                    level: 1
                },
                {
                    id: 'elephant',
                    word: 'Elephant',
                    icon: '🐘',
                    level: 2
                }
            ]
        }
    );

    writeLanguageFixture(
        languagesDirectory,

        createLanguageConfig({
            code: 'fr',
            locale: 'fr-FR',
            language: 'French',
            nativeName: 'Français',
            enabled: false,
            order: 2
        })
    );

    writeLanguageFixture(
        languagesDirectory,

        createLanguageConfig({
            code: 'ar',
            locale: 'ar-SA',
            language: 'Arabic',
            nativeName: 'العربية',
            direction: 'rtl',
            enabled: true,
            order: 3
        }),

        {
            greetings: [
                {
                    id: 'hello',
                    phrase: 'مرحبا',
                    icon: '👋',
                    level: 1
                }
            ]
        }
    );

    return {
        dataDirectory: targetDataDirectory,
        languagesDirectory
    };
};
