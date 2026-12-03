
import {
    describe,
    test,
    expect,
    beforeEach
} from 'vitest';

import { createLanguageRegistry } from './createLanguageRegistry';

import { createLanguageFixtures } from '../../../test/fixtures/languageFixtures';

describe('Language Registry', () => {

    let fixtures;
    let registry;

    beforeEach(() => {
        fixtures = createLanguageFixtures();
        registry = createLanguageRegistry(fixtures);
    });

    test('returns an enabled language configuration', () => {

        expect(registry.getLanguage('en'))
            .toMatchObject({
                code: 'en',
                locale: 'en-GB',
                enabled: true
            });
    });

    test('returns null for an unknown language', () => {

        expect(registry.getLanguage('unknown'))
            .toBeNull();
    });

    test('returns all language metadata', () => {

        expect(registry.getLanguages())
            .toHaveLength(3);
    });

    test('calculates language availability', () => {

        expect(registry.isLanguageAvailable('en'))
            .toBe(true);

        expect(registry.isLanguageAvailable('ar'))
            .toBe(true);

        expect(registry.isLanguageAvailable('fr'))
            .toBe(false);
    });

    test('returns language metadata', () => {

        expect(registry.getLanguageMetadata('en'))
            .toMatchObject({
                nativeName: 'English',
                folder: '/en',
                available: true
            });
    });

    test('returns available languages', () => {

        expect(registry.getAvailableLanguages())
            .toEqual(['en', 'ar']);
    });

    test('returns a vocabulary category', () => {

        expect(registry.getCategory('en', 'animals'))
            .toMatchObject({
                title: 'Animals',
                type: 'vocabulary'
            });
    });

    test('returns null for an unknown category', () => {

        expect(registry.getCategory('en', 'unknown'))
            .toBeNull();
    });

    test('returns alphabet content', () => {

        expect(
            registry.getCategoryContent('en', 'alphabet')
        ).toEqual(fixtures.en.content.alphabet);
    });

    test('returns vocabulary content', () => {

        expect(
            registry.getCategoryContent('en', 'animals')
        ).toEqual(fixtures.en.content.animals);
    });

    test('handles invalid content requests', () => {

        expect(
            registry.getCategoryContent('unknown', 'animals')
        ).toBeNull();

        expect(
            registry.getCategoryContent('en', 'unknown')
        ).toBeNull();
    });

    test('rejects inherited object properties', () => {

        expect(registry.getLanguage('constructor'))
            .toBeNull();

        expect(registry.getLanguage('toString'))
            .toBeNull();

        expect(registry.getLanguage('__proto__'))
            .toBeNull();
    });

    test('includes disabled languages in metadata', () => {

        expect(registry.getLanguageMetadata('fr'))
            .toMatchObject({
                code: 'fr',
                nativeName: 'Français',
                available: false
            });
    });

    test('returns null for disabled languages', () => {

        expect(registry.getLanguage('fr'))
            .toBeNull();
    });

    test('returns multiple enabled languages', () => {

        expect(registry.getLanguage('en'))
            .not.toBeNull();

        expect(registry.getLanguage('ar'))
            .not.toBeNull();
    });

    test('sorts languages by configured order', () => {

        expect(
            registry.getLanguages().map(language => language.code)
        ).toEqual(['en', 'fr', 'ar']);
    });

    test('generates language routes automatically', () => {

        registry.getLanguages().forEach(language => {

            expect(language.folder)
                .toBe(`/${language.code}`);
        });
    });

    test('uses language codes as stable identifiers', () => {

        registry.getLanguages().forEach(language => {

            expect(language.id)
                .toBe(language.code);
        });
    });

    test('includes reading direction in metadata', () => {

        expect(registry.getLanguageMetadata('en').direction)
            .toBe('ltr');

        expect(registry.getLanguageMetadata('ar').direction)
            .toBe('rtl');
    });

    test('includes only enabled languages as available', () => {

        expect(registry.getAvailableLanguages())
            .toContain('en');

        expect(registry.getAvailableLanguages())
            .toContain('ar');

        expect(registry.getAvailableLanguages())
            .not.toContain('fr');
    });

    test('returns null metadata for unknown languages', () => {

        expect(registry.getLanguageMetadata('unknown'))
            .toBeNull();
    });

    test('prevents access to disabled language categories', () => {

        expect(registry.getCategory('fr', 'animals'))
            .toBeNull();

        expect(registry.getCategoryContent('fr', 'animals'))
            .toBeNull();
    });

    test('returns phrase content', () => {

        expect(
            registry.getCategoryContent('ar', 'greetings')
        ).toEqual(fixtures.ar.content.greetings);
    });

    test('supports enabling an additional language', () => {

        fixtures.fr.enabled = true;

        const updatedRegistry =
            createLanguageRegistry(fixtures);

        expect(updatedRegistry.getAvailableLanguages())
            .toEqual(['en', 'fr', 'ar']);

        expect(
            updatedRegistry.getCategoryContent('fr', 'animals')
        ).toEqual(fixtures.fr.content.animals);
    });

    test('supports adding a new language', () => {

        fixtures.it = {
            ...fixtures.en,
            code: 'it',
            locale: 'it-IT',
            language: 'Italian',
            nativeName: 'Italiano',
            flag: '/flags/it.svg',
            order: 4
        };

        const updatedRegistry =
            createLanguageRegistry(fixtures);

        expect(updatedRegistry.getLanguages())
            .toHaveLength(4);

        expect(updatedRegistry.getAvailableLanguages())
            .toContain('it');

        expect(updatedRegistry.getLanguageMetadata('it'))
            .toMatchObject({
                code: 'it',
                folder: '/it',
                available: true
            });
    });

    test('supports adding new category content', () => {

        fixtures.en.content.animals.push({
            id: 'fox',
            word: 'Fox',
            icon: '🦊'
        });

        const updatedRegistry =
            createLanguageRegistry(fixtures);

        expect(
            updatedRegistry.getCategoryContent('en', 'animals')
        ).toHaveLength(4);
    });

    test('handles an empty registry', () => {

        const emptyRegistry = createLanguageRegistry();

        expect(emptyRegistry.getLanguages())
            .toEqual([]);

        expect(emptyRegistry.getAvailableLanguages())
            .toEqual([]);

        expect(emptyRegistry.getLanguage('en'))
            .toBeNull();
    });

    test('defaults to left-to-right reading direction', () => {

        delete fixtures.en.direction;

        const updatedRegistry =
            createLanguageRegistry(fixtures);

        expect(updatedRegistry.getLanguageMetadata('en').direction)
            .toBe('ltr');
    });

    test('defaults to order 999', () => {

        delete fixtures.en.order;

        const updatedRegistry =
            createLanguageRegistry(fixtures);

        expect(updatedRegistry.getLanguageMetadata('en').order)
            .toBe(999);
    });

    test('sorts alphabetically when orders are equal', () => {

        fixtures.en.order = 1;
        fixtures.fr.order = 1;
        fixtures.ar.order = 1;

        const updatedRegistry =
            createLanguageRegistry(fixtures);

        expect(
            updatedRegistry.getLanguages().map(
                language => language.code
            )
        ).toEqual(['ar', 'en', 'fr']);
    });

    test('handles missing category content', () => {

        delete fixtures.en.content.animals;

        const updatedRegistry =
            createLanguageRegistry(fixtures);

        expect(
            updatedRegistry.getCategoryContent('en', 'animals')
        ).toBeNull();
    });

    test('does not modify the original registry', () => {

        const original = JSON.stringify(fixtures);

        registry.getLanguages();
        registry.getAvailableLanguages();
        registry.getLanguageMetadata('en');
        registry.getCategoryContent('en', 'animals');

        expect(JSON.stringify(fixtures))
            .toBe(original);
    });

});
