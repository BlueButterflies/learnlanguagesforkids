
import {
    describe,
    test,
    expect
} from 'vitest';

import {
    getLanguageDirection,
    getLanguageLocale,
    getLanguageAttributes
} from './languageAttributes';

describe('Language Direction', () => {

    test('supports left-to-right languages', () => {

        expect(
            getLanguageDirection({
                direction: 'ltr'
            })
        ).toBe('ltr');

    });

    test('supports right-to-left languages', () => {

        expect(
            getLanguageDirection({
                direction: 'rtl'
            })
        ).toBe('rtl');

    });

    test('defaults to ltr when direction is missing', () => {

        expect(
            getLanguageDirection({})
        ).toBe('ltr');

    });

    test('defaults to ltr for undefined language', () => {

        expect(
            getLanguageDirection(undefined)
        ).toBe('ltr');

    });

    test('defaults to ltr for null language', () => {

        expect(
            getLanguageDirection(null)
        ).toBe('ltr');

    });

    test('defaults to ltr for invalid direction', () => {

        expect(
            getLanguageDirection({
                direction: 'invalid'
            })
        ).toBe('ltr');

    });

});

describe('Language Locale', () => {

    test.each([
        'en-GB',
        'bg-BG',
        'it-IT',
        'de-DE',
        'ar-SA',
        'he-IL',
        'fa-IR',
        'ur-PK',
        'ja-JP',
        'zh-Hans-CN',
        'ko-KR',
        'hi-IN'
    ])('supports locale %s', (locale) => {

        expect(
            getLanguageLocale({ locale })
        ).toBe(locale);

    });

    test('canonicalizes locale casing', () => {

        expect(
            getLanguageLocale({
                locale: 'en-gb'
            })
        ).toBe('en-GB');

    });

    test('supports language-only locales', () => {

        expect(
            getLanguageLocale({
                locale: 'en'
            })
        ).toBe('en');

    });

    test('handles missing locale', () => {

        expect(
            getLanguageLocale({})
        ).toBeUndefined();

    });

    test('handles undefined language', () => {

        expect(
            getLanguageLocale(undefined)
        ).toBeUndefined();

    });

    test('handles null language', () => {

        expect(
            getLanguageLocale(null)
        ).toBeUndefined();

    });

    test('handles empty locale', () => {

        expect(
            getLanguageLocale({
                locale: ''
            })
        ).toBeUndefined();

    });

    test('handles whitespace-only locale', () => {

        expect(
            getLanguageLocale({
                locale: '   '
            })
        ).toBeUndefined();

    });

    test('handles invalid locale syntax', () => {

        expect(
            getLanguageLocale({
                locale: 'en_GB'
            })
        ).toBeUndefined();

    });

    test('handles non-string locales', () => {

        expect(
            getLanguageLocale({
                locale: 123
            })
        ).toBeUndefined();

    });

});

describe('Language Attributes', () => {

    test('creates attributes for LTR languages', () => {

        expect(
            getLanguageAttributes({
                locale: 'en-GB',
                direction: 'ltr'
            })
        ).toEqual({
            lang: 'en-GB',
            dir: 'ltr'
        });

    });

    test('creates attributes for RTL languages', () => {

        expect(
            getLanguageAttributes({
                locale: 'ar-SA',
                direction: 'rtl'
            })
        ).toEqual({
            lang: 'ar-SA',
            dir: 'rtl'
        });

    });

    test('uses the default direction when missing', () => {

        expect(
            getLanguageAttributes({
                locale: 'ja-JP'
            })
        ).toEqual({
            lang: 'ja-JP',
            dir: 'ltr'
        });

    });

    test('handles missing language configuration', () => {

        expect(
            getLanguageAttributes()
        ).toEqual({
            lang: undefined,
            dir: 'ltr'
        });

    });

    test('does not modify the language configuration', () => {

        const language = Object.freeze({
            locale: 'ar-sa',
            direction: 'rtl'
        });

        expect(
            getLanguageAttributes(language)
        ).toEqual({
            lang: 'ar-SA',
            dir: 'rtl'
        });

        expect(language.locale).toBe('ar-sa');

    });

});
