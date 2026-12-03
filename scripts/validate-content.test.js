
// @vitest-environment node

import {
    describe,
    test,
    expect,
    beforeEach,
    afterEach
} from 'vitest';

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import {
    writeJson,
    createLanguageConfig,
    writeLanguageFixture,
    createContentFixtures
} from './fixtures/contentFixtures.mjs';

const rootDirectory = fileURLToPath(
    new URL('../', import.meta.url)
);

const sourceDataDirectory = path.join(
    rootDirectory,
    'src',
    'components',
    'Data'
);

const validatorPath = path.join(
    rootDirectory,
    'scripts',
    'validate-content.mjs'
);

let temporaryDirectory;
let dataDirectory;
let languagesDirectory;

const readJson = (filePath) => {

    return JSON.parse(
        fs.readFileSync(filePath, 'utf8')
            .replace(/^\uFEFF/, '')
    );
};

const languageFile = (language, file) =>
    path.join(
        languagesDirectory,
        language,
        file
    );

const runValidator = () => {

    const result = spawnSync(
        process.execPath,
        [validatorPath],
        {
            encoding: 'utf8',
            timeout: 10000,
            env: {
                ...process.env,
                LLFK_DATA_DIRECTORY: dataDirectory
            }
        }
    );

    if (result.error) {
        throw result.error;
    }

    return {
        status: result.status,
        stdout: result.stdout,
        stderr: result.stderr,
        output: `${result.stdout}\n${result.stderr}`
    };
};


beforeEach(() => {

    temporaryDirectory = fs.mkdtempSync(
        path.join(
            os.tmpdir(),
            'llfk-validator-'
        )
    );

    dataDirectory = path.join(
        temporaryDirectory,
        'Data'
    );

    const fixtures = createContentFixtures(
        sourceDataDirectory,
        dataDirectory
    );

    languagesDirectory =
        fixtures.languagesDirectory;
});


afterEach(() => {

    if (temporaryDirectory) {

        fs.rmSync(
            temporaryDirectory,
            {
                recursive: true,
                force: true
            }
        );
    }

    temporaryDirectory = undefined;
    dataDirectory = undefined;
    languagesDirectory = undefined;
});

describe('Content Validator Integration', () => {

   
    test('accepts valid fixture content', () => {

        const result = runValidator();

        expect(result.status).toBe(0);

        expect(result.output).toContain(
            'Content validation passed.'
        );

        expect(result.output).toContain(
            'Languages: 3'
        );

        expect(result.output).toContain(
            'Content files: 3'
        );

        expect(result.output).toContain(
            'Learning items: 6'
        );

        expect(result.output).toContain(
            'Errors: 0'
        );
    });

    test('rejects malformed JSON', () => {

        fs.writeFileSync(
            languageFile('en', 'animals.json'),
            '{ invalid JSON',
            'utf8'
        );

        const result = runValidator();

        expect(result.status).toBe(1);
        expect(result.output).toContain('animals.json');
    });

    test('rejects missing required properties', () => {

        writeJson(
            languageFile('en', 'animals.json'),
            [
                {
                    id: 'dog'
                }
            ]
        );

        const result = runValidator();

        expect(result.status).toBe(1);
        expect(result.output).toContain('word');
    });

    test('rejects unknown properties', () => {

        writeJson(
            languageFile('en', 'animals.json'),
            [
                {
                    id: 'dog',
                    word: 'Dog',
                    unknownProperty: true
                }
            ]
        );

        const result = runValidator();

        expect(result.status).toBe(1);

        expect(result.output).toContain(
            'additional properties'
        );
    });

    test('rejects duplicate item IDs', () => {

        writeJson(
            languageFile('en', 'animals.json'),
            [
                {
                    id: 'dog',
                    word: 'Dog'
                },
                {
                    id: 'dog',
                    word: 'Another dog'
                }
            ]
        );

        const result = runValidator();

        expect(result.status).toBe(1);

        expect(result.output).toContain(
            'Duplicate item ID'
        );
    });

    test('rejects invalid learning levels', () => {

        writeJson(
            languageFile('en', 'animals.json'),
            [
                {
                    id: 'dog',
                    word: 'Dog',
                    level: 6
                }
            ]
        );

        const result = runValidator();

        expect(result.status).toBe(1);
        expect(result.output).toContain('/0/level');
    });

    test('rejects invalid item identifiers', () => {

        writeJson(
            languageFile('en', 'animals.json'),
            [
                {
                    id: 'Invalid ID!',
                    word: 'Dog'
                }
            ]
        );

        const result = runValidator();

        expect(result.status).toBe(1);
        expect(result.output).toContain('/0/id');
    });

    test('rejects unknown curriculum categories', () => {

        writeJson(
            languageFile('en', 'unknown.json'),
            []
        );

        const result = runValidator();

        expect(result.status).toBe(1);

        expect(result.output).toContain(
            'Unknown curriculum category'
        );
    });

    test('rejects mismatched language codes', () => {

        const configPath = languageFile(
            'en',
            'language.json'
        );

        const config = readJson(configPath);

        config.code = 'fr';

        writeJson(configPath, config);

        const result = runValidator();

        expect(result.status).toBe(1);

        expect(result.output).toContain(
            'does not match folder'
        );
    });

    test('rejects invalid locales', () => {

        const configPath = languageFile(
            'en',
            'language.json'
        );

        const config = readJson(configPath);

        config.locale = 'invalid_locale';

        writeJson(configPath, config);

        const result = runValidator();

        expect(result.status).toBe(1);

        expect(result.output).toContain(
            'Invalid locale'
        );
    });

    test('rejects missing language configuration', () => {

        fs.rmSync(
            languageFile('en', 'language.json')
        );

        const result = runValidator();

        expect(result.status).toBe(1);

        expect(result.output).toContain(
            'Missing language configuration'
        );
    });

    test('rejects enabled languages without content', () => {

        writeJson(
            languageFile('en', 'alphabet.json'),
            []
        );

        writeJson(
            languageFile('en', 'animals.json'),
            []
        );

        const result = runValidator();

        expect(result.status).toBe(1);

        expect(result.output).toContain(
            'Enabled languages must contain'
        );
    });

    test('accepts disabled languages without content', () => {

        const configPath = languageFile(
            'en',
            'language.json'
        );

        const config = readJson(configPath);

        config.enabled = false;

        writeJson(configPath, config);

        writeJson(
            languageFile('en', 'alphabet.json'),
            []
        );

        writeJson(
            languageFile('en', 'animals.json'),
            []
        );

        const result = runValidator();

        expect(result.status).toBe(0);
    });

    test('accepts valid phrase content', () => {

        writeJson(
            languageFile('en', 'greetings.json'),
            [
                {
                    id: 'good-morning',
                    phrase: 'Good morning!',
                    icon: '☀️',
                    level: 1
                }
            ]
        );

        const result = runValidator();

        expect(result.status).toBe(0);

        expect(result.output).toContain(
            'greetings.json (1 items)'
        );
    });

    test('rejects invalid phrase content', () => {

        writeJson(
            languageFile('en', 'greetings.json'),
            [
                {
                    id: 'good-morning',
                    word: 'Good morning!'
                }
            ]
        );

        const result = runValidator();

        expect(result.status).toBe(1);
        expect(result.output).toContain('phrase');
    });


    test('accepts a newly added disabled language', () => {

        writeLanguageFixture(
            languagesDirectory,

            createLanguageConfig({
                code: 'it',
                locale: 'it-IT',
                language: 'Italian',
                nativeName: 'Italiano',
                enabled: false
            })
        );

        const result = runValidator();

        expect(result.status).toBe(0);
        expect(result.output).toContain('Languages: 4');
    });

    test('accepts a newly added enabled language', () => {

        writeLanguageFixture(
            languagesDirectory,

            createLanguageConfig({
                code: 'it',
                locale: 'it-IT',
                language: 'Italian',
                nativeName: 'Italiano',
                enabled: true
            }),

            {
                animals: [
                    {
                        id: 'dog',
                        word: 'Cane',
                        icon: '🐶'
                    }
                ]
            }
        );

        const result = runValidator();

        expect(result.status).toBe(0);
        expect(result.output).toContain('Languages: 4');
        expect(result.output).toContain('Learning items: 7');
    });

    test('accepts additional learning categories', () => {

        writeJson(
            languageFile('en', 'colors.json'),
            [
                {
                    id: 'red',
                    word: 'Red',
                    icon: '🔴'
                }
            ]
        );

        const result = runValidator();

        expect(result.status).toBe(0);

        expect(result.output).toContain(
            'colors.json (1 items)'
        );

        expect(result.output).toContain(
            'Content files: 4'
        );
    });

    test('accepts additional learning items', () => {

        const animalsPath =
            languageFile('en', 'animals.json');

        const animals = readJson(animalsPath);

        animals.push({
            id: 'fox',
            word: 'Fox',
            icon: '🦊'
        });

        writeJson(animalsPath, animals);

        const result = runValidator();

        expect(result.status).toBe(0);

        expect(result.output).toContain(
            'animals.json (4 items)'
        );

        expect(result.output).toContain(
            'Learning items: 7'
        );
    });

    test('accepts right-to-left languages', () => {

        const result = runValidator();

        expect(result.status).toBe(0);

        expect(result.output).toContain(
            'Validating language: ar'
        );

        expect(result.output).toContain(
            'greetings.json (1 items)'
        );
    });

    test('rejects invalid reading direction', () => {

        const configPath =
            languageFile('ar', 'language.json');

        const config = readJson(configPath);

        config.direction = 'vertical';

        writeJson(configPath, config);

        const result = runValidator();

        expect(result.status).toBe(1);

        expect(result.output).toContain(
            '/direction'
        );
    });

    test('rejects invalid language colors', () => {

        const configPath =
            languageFile('en', 'language.json');

        const config = readJson(configPath);

        config.color = 'invalid-color';

        writeJson(configPath, config);

        const result = runValidator();

        expect(result.status).toBe(1);

        expect(result.output).toContain(
            '/color'
        );
    });

    test('rejects missing required language metadata', () => {

        const configPath =
            languageFile('en', 'language.json');

        const config = readJson(configPath);

        delete config.nativeName;

        writeJson(configPath, config);

        const result = runValidator();

        expect(result.status).toBe(1);

        expect(result.output).toContain(
            'nativeName'
        );
    });

    test('validates content of disabled languages', () => {

        writeJson(
            languageFile('fr', 'animals.json'),
            [
                {
                    id: 'dog'
                }
            ]
        );

        const result = runValidator();

        expect(result.status).toBe(1);

        expect(result.output).toContain(
            'word'
        );
    });

    test('accepts valid content in disabled languages', () => {

        writeJson(
            languageFile('fr', 'animals.json'),
            [
                {
                    id: 'dog',
                    word: 'Chien'
                }
            ]
        );

        const result = runValidator();

        expect(result.status).toBe(0);

        expect(result.output).toContain(
            'Learning items: 7'
        );
    });

    test('accepts empty optional categories', () => {

        writeJson(
            languageFile('en', 'colors.json'),
            []
        );

        const result = runValidator();

        expect(result.status).toBe(0);

        expect(result.output).toContain(
            'colors.json (0 items)'
        );
    });

    test('rejects content that is not an array', () => {

        writeJson(
            languageFile('en', 'animals.json'),
            {
                id: 'dog',
                word: 'Dog'
            }
        );

        const result = runValidator();

        expect(result.status).toBe(1);

        expect(result.output).toContain(
            'must be array'
        );
    });

    test('rejects missing alphabet letters', () => {

        writeJson(
            languageFile('en', 'alphabet.json'),
            [
                {
                    id: 'a',
                    lowercase: 'a'
                }
            ]
        );

        const result = runValidator();

        expect(result.status).toBe(1);

        expect(result.output).toContain(
            'letter'
        );
    });

    test('accepts alphabet items without lowercase', () => {

        writeJson(
            languageFile('en', 'alphabet.json'),
            [
                {
                    id: 'a',
                    letter: 'A'
                }
            ]
        );

        const result = runValidator();

        expect(result.status).toBe(0);
    });

    test('allows identical item IDs in different languages', () => {

        writeJson(
            languageFile('fr', 'animals.json'),
            [
                {
                    id: 'dog',
                    word: 'Chien'
                }
            ]
        );

        const result = runValidator();

        expect(result.status).toBe(0);

        expect(result.output).not.toContain(
            'Duplicate item ID'
        );
    });


});
