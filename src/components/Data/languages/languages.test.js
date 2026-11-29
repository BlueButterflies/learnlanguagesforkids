
import { describe, test, expect } from 'vitest';

import {
    getLanguage,
    getLanguages,
    getLanguageMetadata,
    getCategory,
    getCategoryContent,
    getAvailableLanguages,
    isLanguageAvailable
} from './index';

describe('Language Registry', () => {

    test('returns the English configuration', () => {
        const language = getLanguage('en');

        expect(language).not.toBeNull();
        expect(language.code).toBe('en');
        expect(language.locale).toBe('en-GB');
    });

    test('returns null for an unknown language', () => {
        expect(getLanguage('xyz')).toBeNull();
    });

    test('returns all language metadata', () => {
        expect(getLanguages()).toHaveLength(4);
    });

    test('calculates language availability', () => {
        expect(isLanguageAvailable('en')).toBe(true);
        expect(isLanguageAvailable('bg')).toBe(false);
        expect(isLanguageAvailable('it')).toBe(false);
        expect(isLanguageAvailable('de')).toBe(false);
    });

    test('returns English metadata', () => {
        const metadata = getLanguageMetadata('en');

        expect(metadata.nativeName).toBe('English');
        expect(metadata.folder).toBe('/en');
        expect(metadata.available).toBe(true);
    });

    test('returns available languages', () => {
        expect(getAvailableLanguages()).toEqual(['en']);
    });

    test('returns the animals category', () => {
        const category = getCategory('en', 'animals');

        expect(category.title).toBe('Animals');
        expect(category.type).toBe('vocabulary');
    });

    test('returns null for an unknown category', () => {
        expect(
            getCategory('en', 'unknown')
        ).toBeNull();
    });

    test('returns all English alphabet letters', () => {
        expect(
            getCategoryContent('en', 'alphabet')
        ).toHaveLength(26);
    });

    test('returns all English animal words', () => {
        expect(
            getCategoryContent('en', 'animals')
        ).toHaveLength(10);
    });

    test('handles invalid content requests', () => {
        expect(
            getCategoryContent('xyz', 'animals')
        ).toBeNull();

        expect(
            getCategoryContent('en', 'unknown')
        ).toBeNull();
    });

    test('rejects inherited object properties', () => {
        expect(getLanguage('constructor')).toBeNull();
        expect(getLanguage('toString')).toBeNull();
        expect(getLanguage('__proto__')).toBeNull();
    });

});
