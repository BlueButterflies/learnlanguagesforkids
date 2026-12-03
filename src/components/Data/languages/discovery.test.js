
import {
    describe,
    test,
    expect,
    beforeEach
} from 'vitest';

import { createLanguageDiscovery } from './createLanguageDiscovery';

import { createDiscoveryFixtures } from '../../../test/fixtures/discoveryFixtures';

describe('Automatic Language Discovery', () => {

    let fixtures;
    let discovery;

    beforeEach(() => {

        fixtures = createDiscoveryFixtures();

        discovery = createLanguageDiscovery(
            fixtures.languageModules,
            fixtures.contentModules
        );
    });

    test('discovers all language configurations', () => {

        expect(discovery.discoverLanguages())
            .toHaveLength(3);
    });

    test('discovers language configuration automatically', () => {

        expect(discovery.discoverLanguages())
            .toContainEqual(
                expect.objectContaining({
                    code: 'en',
                    locale: 'en-GB'
                })
            );
    });

    test('returns unique language codes', () => {

        const codes = discovery.discoverLanguages().map(
            language => language.code
        );

        expect(new Set(codes).size)
            .toBe(codes.length);
    });

    test('discovers alphabet content', () => {

        const content =
            discovery.discoverLanguageContent('en');

        expect(content.alphabet)
            .toEqual(
                fixtures.contentModules['./en/alphabet.json']
            );
    });

    test('discovers vocabulary content', () => {

        const content =
            discovery.discoverLanguageContent('en');

        expect(content.animals)
            .toEqual(
                fixtures.contentModules['./en/animals.json']
            );
    });

    test('excludes language configuration from content', () => {

        const content =
            discovery.discoverLanguageContent('en');

        expect(content)
            .not.toHaveProperty('language');
    });

    test('returns empty content for unknown languages', () => {

        expect(
            discovery.discoverLanguageContent('unknown')
        ).toEqual({});
    });

    test('builds the language registry automatically', () => {

        const registry =
            discovery.discoverLanguageRegistry();

        expect(Object.keys(registry).sort())
            .toEqual(['ar', 'en', 'fr']);
    });

    test('includes language configuration in the registry', () => {

        const registry =
            discovery.discoverLanguageRegistry();

        expect(registry.en)
            .toMatchObject({
                code: 'en',
                locale: 'en-GB',
                enabled: true
            });
    });

    test('includes learning content in the registry', () => {

        const registry =
            discovery.discoverLanguageRegistry();

        expect(registry.en.content)
            .toHaveProperty('alphabet');

        expect(registry.en.content)
            .toHaveProperty('animals');
    });

    test('includes every discovered language in the registry', () => {

        const registry =
            discovery.discoverLanguageRegistry();

        discovery.discoverLanguages().forEach(language => {

            expect(Object.hasOwn(registry, language.code))
                .toBe(true);
        });
    });

    test('discovers phrase content', () => {

        const content =
            discovery.discoverLanguageContent('ar');

        expect(content.greetings)
            .toEqual(
                fixtures.contentModules['./ar/greetings.json']
            );
    });

    test('preserves right-to-left reading direction', () => {

        const registry =
            discovery.discoverLanguageRegistry();

        expect(registry.ar.direction)
            .toBe('rtl');
    });

    test('discovers disabled languages', () => {

        const registry =
            discovery.discoverLanguageRegistry();

        expect(registry.fr.enabled)
            .toBe(false);
    });

    test('keeps content from different languages separate', () => {

        const english =
            discovery.discoverLanguageContent('en');

        const french =
            discovery.discoverLanguageContent('fr');

        expect(english.animals[0].word)
            .toBe('Dog');

        expect(french.animals[0].word)
            .toBe('Chien');
    });

    test('supports languages with partial content', () => {

        const registry =
            discovery.discoverLanguageRegistry();

        expect(
            registry.fr.categories.map(
                category => category.id
            )
        ).toEqual(['animals']);
    });

    test('discovers a newly added language', () => {

        fixtures.languageModules['./it/language.json'] = {
            code: 'it',
            locale: 'it-IT',
            language: 'Italian',
            nativeName: 'Italiano',
            enabled: true
        };

        fixtures.contentModules['./it/animals.json'] = [
            {
                id: 'dog',
                word: 'Cane',
                icon: '🐶'
            }
        ];

        const updatedDiscovery = createLanguageDiscovery(
            fixtures.languageModules,
            fixtures.contentModules
        );

        const registry =
            updatedDiscovery.discoverLanguageRegistry();

        expect(Object.keys(registry))
            .toHaveLength(4);

        expect(registry.it.content.animals[0].word)
            .toBe('Cane');
    });

    test('discovers newly added categories', () => {

        fixtures.contentModules['./en/colors.json'] = [
            {
                id: 'red',
                word: 'Red',
                icon: '🔴'
            }
        ];

        const updatedDiscovery = createLanguageDiscovery(
            fixtures.languageModules,
            fixtures.contentModules
        );

        const registry =
            updatedDiscovery.discoverLanguageRegistry();

        expect(
            registry.en.categories.map(
                category => category.id
            )
        ).toContain('colors');
    });

    test('discovers additional learning items', () => {

        fixtures.contentModules['./en/animals.json'].push({
            id: 'fox',
            word: 'Fox',
            icon: '🦊'
        });

        const updatedDiscovery = createLanguageDiscovery(
            fixtures.languageModules,
            fixtures.contentModules
        );

        expect(
            updatedDiscovery
                .discoverLanguageContent('en')
                .animals
        ).toHaveLength(4);
    });

    test('ignores empty categories', () => {

        fixtures.contentModules['./en/colors.json'] = [];

        const updatedDiscovery = createLanguageDiscovery(
            fixtures.languageModules,
            fixtures.contentModules
        );

        const registry =
            updatedDiscovery.discoverLanguageRegistry();

        expect(
            registry.en.categories.map(
                category => category.id
            )
        ).not.toContain('colors');
    });

    test('ignores unknown categories in the learning catalog', () => {

        fixtures.contentModules['./en/unknown-category.json'] = [
            {
                id: 'example',
                word: 'Example'
            }
        ];

        const updatedDiscovery = createLanguageDiscovery(
            fixtures.languageModules,
            fixtures.contentModules
        );

        const registry =
            updatedDiscovery.discoverLanguageRegistry();

        expect(
            registry.en.categories.map(
                category => category.id
            )
        ).not.toContain('unknown-category');
    });

    test('supports languages without learning content', () => {

        fixtures.languageModules['./ja/language.json'] = {
            code: 'ja',
            locale: 'ja-JP',
            language: 'Japanese',
            nativeName: '日本語',
            enabled: false
        };

        const updatedDiscovery = createLanguageDiscovery(
            fixtures.languageModules,
            fixtures.contentModules
        );

        const registry =
            updatedDiscovery.discoverLanguageRegistry();

        expect(registry.ja.content)
            .toEqual({});

        expect(registry.ja.categories)
            .toEqual([]);
    });

    test('derives language codes from directory names', () => {

        fixtures.languageModules['./en/language.json'].code =
            'incorrect';

        const updatedDiscovery = createLanguageDiscovery(
            fixtures.languageModules,
            fixtures.contentModules
        );

        expect(
            updatedDiscovery.discoverLanguageRegistry().en.code
        ).toBe('en');
    });

    test('does not register content without language configuration', () => {

        fixtures.contentModules['./ja/animals.json'] = [
            {
                id: 'dog',
                word: '犬'
            }
        ];

        const updatedDiscovery = createLanguageDiscovery(
            fixtures.languageModules,
            fixtures.contentModules
        );

        expect(
            updatedDiscovery.discoverLanguageRegistry()
        ).not.toHaveProperty('ja');
    });

    test('handles empty discovery modules', () => {

        const emptyDiscovery =
            createLanguageDiscovery();

        expect(emptyDiscovery.discoverLanguages())
            .toEqual([]);

        expect(emptyDiscovery.discoverLanguageRegistry())
            .toEqual({});

        expect(emptyDiscovery.discoverLanguageContent('en'))
            .toEqual({});
    });

    test('does not modify the original modules', () => {

        const original = JSON.stringify(fixtures);

        discovery.discoverLanguages();
        discovery.discoverLanguageContent('en');
        discovery.discoverLanguageRegistry();

        expect(JSON.stringify(fixtures))
            .toBe(original);
    });

});
