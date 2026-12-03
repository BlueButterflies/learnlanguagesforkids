
import {
    describe,
    test,
    expect
} from 'vitest';

import languageRegistry, {
    getLanguage,
    getLanguages,
    getLanguageMetadata,
    getCategory,
    getCategoryContent,
    getAvailableLanguages,
    isLanguageAvailable
} from './index';

const configurations = Object.values(languageRegistry);

describe('Dynamic Language Catalog', () => {

    test('contains at least one registered language', () => {

        expect(configurations.length)
            .toBeGreaterThan(0);
    });

    test('includes metadata for every registered language', () => {

        expect(
            getLanguages().map(language => language.code).sort()
        ).toEqual(
            Object.keys(languageRegistry).sort()
        );
    });

    test('uses unique language identifiers', () => {

        const codes = getLanguages().map(
            language => language.code
        );

        expect(new Set(codes).size)
            .toBe(codes.length);
    });

    test('returns all enabled languages', () => {

        const expected = configurations
            .filter(language => language.enabled === true)
            .map(language => language.code)
            .sort();

        expect([...getAvailableLanguages()].sort())
            .toEqual(expected);
    });

    test.each(configurations)(
        'returns correct metadata for $code',
        language => {

            expect(getLanguageMetadata(language.code))
                .toMatchObject({
                    id: language.code,
                    code: language.code,
                    locale: language.locale,
                    nativeName: language.nativeName,
                    folder: `/${language.code}`,
                    direction: language.direction ?? 'ltr',
                    order: language.order ?? 999,
                    available: language.enabled === true
                });
        }
    );

    test.each(configurations)(
        'respects availability for $code',
        language => {

            expect(isLanguageAvailable(language.code))
                .toBe(language.enabled === true);

            if (language.enabled === true) {

                expect(getLanguage(language.code))
                    .toEqual(language);

            } else {

                expect(getLanguage(language.code))
                    .toBeNull();
            }
        }
    );

    test.each(configurations)(
        'respects category access for $code',
        language => {

            language.categories.forEach(category => {

                if (language.enabled === true) {

                    expect(
                        getCategory(language.code, category.id)
                    ).toEqual(category);

                    expect(
                        getCategoryContent(
                            language.code,
                            category.id
                        )
                    ).toEqual(language.content[category.id]);

                } else {

                    expect(
                        getCategory(language.code, category.id)
                    ).toBeNull();

                    expect(
                        getCategoryContent(
                            language.code,
                            category.id
                        )
                    ).toBeNull();
                }
            });
        }
    );

});
