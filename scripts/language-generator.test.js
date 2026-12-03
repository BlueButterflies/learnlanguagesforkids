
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

import {
    isValidLanguageCode,
    isValidLocale,
    isValidColor,
    isValidDirection,
    isValidFlagPath,
    isNonEmptyString,
    buildLanguageConfig,
    generateLanguage
} from './language-generator.mjs';

const frenchOptions = {
    code: 'fr',
    language: 'French',
    nativeName: 'Français',
    locale: 'fr-FR'
};

describe('Language Generator Validation', () => {

    test('accepts standard language codes', () => {
        expect(isValidLanguageCode('fr')).toBe(true);
        expect(isValidLanguageCode('es')).toBe(true);
        expect(isValidLanguageCode('pt-br')).toBe(true);
    });

    test('rejects invalid language codes', () => {
        expect(isValidLanguageCode('FR')).toBe(false);
        expect(isValidLanguageCode('')).toBe(false);
        expect(isValidLanguageCode(null)).toBe(false);
    });

    test('rejects path traversal', () => {
        expect(isValidLanguageCode('../fr')).toBe(false);
        expect(isValidLanguageCode('../../')).toBe(false);
    });

    test('accepts valid locales', () => {
        expect(isValidLocale('fr-FR')).toBe(true);
        expect(isValidLocale('ar-SA')).toBe(true);
        expect(isValidLocale('ja-JP')).toBe(true);
    });

    test('rejects invalid locales', () => {
        expect(isValidLocale('invalid_locale')).toBe(false);
        expect(isValidLocale('')).toBe(false);
        expect(isValidLocale(null)).toBe(false);
    });

    test('validates hexadecimal colors', () => {
        expect(isValidColor('#DFEAF6')).toBe(true);
        expect(isValidColor('#FFFFFF')).toBe(true);
        expect(isValidColor('blue')).toBe(false);
        expect(isValidColor('#123')).toBe(false);
    });

    test('validates reading directions', () => {
        expect(isValidDirection('ltr')).toBe(true);
        expect(isValidDirection('rtl')).toBe(true);
        expect(isValidDirection('vertical')).toBe(false);
    });

    test('accepts local flag paths', () => {
        expect(isValidFlagPath('/flags/fr.svg')).toBe(true);
    });

    test('rejects external flag URLs', () => {
        expect(
            isValidFlagPath('https://example.com/fr.svg')
        ).toBe(false);
    });

    test('rejects unsafe flag paths', () => {
        expect(
            isValidFlagPath('/flags/../fr.svg')
        ).toBe(false);
    });

    test('rejects empty and whitespace-only strings', () => {
        expect(isNonEmptyString('')).toBe(false);
        expect(isNonEmptyString('   ')).toBe(false);
        expect(isNonEmptyString('French')).toBe(true);
    });

});

describe('Language Configuration Builder', () => {

    test('builds a complete language configuration', () => {

        const config = buildLanguageConfig(frenchOptions);

        expect(config).toMatchObject({
            code: 'fr',
            language: 'French',
            nativeName: 'Français',
            locale: 'fr-FR',
            title: 'Learn French'
        });
    });

    test('disables new languages by default', () => {
        expect(
            buildLanguageConfig(frenchOptions).enabled
        ).toBe(false);
    });

    test('applies default configuration values', () => {

        expect(
            buildLanguageConfig(frenchOptions)
        ).toMatchObject({
            direction: 'ltr',
            color: '#DFEAF6',
            order: 999,
            flag: '/flags/fr.svg'
        });
    });

    test('disables stories by default', () => {
        expect(
            buildLanguageConfig(frenchOptions)
                .stories.available
        ).toBe(false);
    });

    test('supports right-to-left languages', () => {

        const config = buildLanguageConfig({
            code: 'ar',
            language: 'Arabic',
            nativeName: 'العربية',
            locale: 'ar-SA',
            direction: 'rtl'
        });

        expect(config.direction).toBe('rtl');
        expect(config.nativeName).toBe('العربية');
    });

    test('supports non-Latin writing systems', () => {

        const config = buildLanguageConfig({
            code: 'ja',
            language: 'Japanese',
            nativeName: '日本語',
            locale: 'ja-JP'
        });

        expect(config.nativeName).toBe('日本語');
    });

    test('rejects invalid configuration values', () => {

        expect(() =>
            buildLanguageConfig({
                ...frenchOptions,
                code: '../fr'
            })
        ).toThrow('Invalid language code.');

        expect(() =>
            buildLanguageConfig({
                ...frenchOptions,
                color: 'blue'
            })
        ).toThrow('Invalid card color.');
    });

});

describe('Language File Generation', () => {

    let temporaryDirectory;

    beforeEach(() => {

        temporaryDirectory = fs.mkdtempSync(
            path.join(
                os.tmpdir(),
                'llfk-generator-'
            )
        );
    });

    afterEach(() => {

        if (temporaryDirectory) {
            fs.rmSync(temporaryDirectory, {
                recursive: true,
                force: true
            });
        }
    });

    test('creates a new language directory', () => {

        const result = generateLanguage(
            temporaryDirectory,
            frenchOptions
        );

        expect(
            fs.existsSync(result.directory)
        ).toBe(true);
    });

    test('creates all required JSON files', () => {

        const result = generateLanguage(
            temporaryDirectory,
            frenchOptions
        );

        expect(
            fs.readdirSync(result.directory).sort()
        ).toEqual([
            'alphabet.json',
            'animals.json',
            'language.json'
        ]);
    });

    test('writes valid language configuration JSON', () => {

        const result = generateLanguage(
            temporaryDirectory,
            frenchOptions
        );

        const config = JSON.parse(
            fs.readFileSync(
                path.join(
                    result.directory,
                    'language.json'
                ),
                'utf8'
            )
        );

        expect(config).toEqual(result.config);
    });

    test('creates empty learning content templates', () => {

        const result = generateLanguage(
            temporaryDirectory,
            frenchOptions
        );

        for (const file of [
            'alphabet.json',
            'animals.json'
        ]) {

            const content = JSON.parse(
                fs.readFileSync(
                    path.join(result.directory, file),
                    'utf8'
                )
            );

            expect(content).toEqual([]);
        }
    });

    test('preserves Unicode characters in JSON files', () => {

        const result = generateLanguage(
            temporaryDirectory,
            frenchOptions
        );

        const content = fs.readFileSync(
            path.join(
                result.directory,
                'language.json'
            ),
            'utf8'
        );

        expect(content).toContain('Français');
    });

    test('prevents overwriting existing languages', () => {

        generateLanguage(
            temporaryDirectory,
            frenchOptions
        );

        expect(() =>
            generateLanguage(
                temporaryDirectory,
                frenchOptions
            )
        ).toThrow('already exists');
    });

    test('preserves existing language content', () => {

        const result = generateLanguage(
            temporaryDirectory,
            frenchOptions
        );

        const filePath = path.join(
            result.directory,
            'animals.json'
        );

        const original = JSON.stringify([
            {
                id: 'dog',
                word: 'Chien'
            }
        ]);

        fs.writeFileSync(filePath, original, 'utf8');

        expect(() =>
            generateLanguage(
                temporaryDirectory,
                frenchOptions
            )
        ).toThrow();

        expect(
            fs.readFileSync(filePath, 'utf8')
        ).toBe(original);
    });

    test('does not create files for invalid configurations', () => {

        expect(() =>
            generateLanguage(
                temporaryDirectory,
                {
                    ...frenchOptions,
                    locale: 'invalid_locale'
                }
            )
        ).toThrow();

        expect(
            fs.readdirSync(temporaryDirectory)
        ).toEqual([]);
    });

});
