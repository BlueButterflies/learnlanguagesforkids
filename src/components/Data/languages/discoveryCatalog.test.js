
import {
    describe,
    test,
    expect
} from 'vitest';

import {
    discoverLanguages,
    discoverLanguageContent,
    discoverLanguageRegistry
} from './discovery';

import {
    getCategories,
    getGroup
} from '../curriculum';

const configurationModules = import.meta.glob(
    './*/language.json',
    {
        eager: true,
        import: 'default'
    }
);

const contentModules = import.meta.glob(
    './*/*.json',
    {
        eager: true,
        import: 'default'
    }
);

const configurations = Object.entries(
    configurationModules
).map(([path, configuration]) => ({
    path,
    code: path.split('/')[1],
    configuration
}));

const registry = discoverLanguageRegistry();

describe('Dynamic Discovery Catalog', () => {

    test('discovers every language configuration file', () => {

        const expectedCodes = configurations
            .map(language => language.code)
            .sort();

        const discoveredCodes = discoverLanguages()
            .map(language => language.code)
            .sort();

        expect(discoveredCodes)
            .toEqual(expectedCodes);
    });

    test('registers every discovered language', () => {

        expect(Object.keys(registry).sort())
            .toEqual(
                configurations.map(
                    language => language.code
                ).sort()
            );
    });

    test('does not generate duplicate language codes', () => {

        const codes = discoverLanguages().map(
            language => language.code
        );

        expect(new Set(codes).size)
            .toBe(codes.length);
    });

    test.each(configurations)(
        'loads configuration for $code',
        ({ code, configuration }) => {

            expect(registry[code])
                .toMatchObject({
                    ...configuration,
                    code
                });
        }
    );

    test.each(configurations)(
        'loads all learning content for $code',
        ({ code }) => {

            const prefix = `./${code}/`;

            const expectedContent = Object.fromEntries(
                Object.entries(contentModules)
                    .filter(([path]) =>
                        path.startsWith(prefix) &&
                        !path.endsWith('/language.json')
                    )
                    .map(([path, data]) => [
                        path.split('/').pop().replace(/\.json$/, ''),
                        data
                    ])
            );

            expect(discoverLanguageContent(code))
                .toEqual(expectedContent);

            expect(registry[code].content)
                .toEqual(expectedContent);
        }
    );

    test.each(configurations)(
        'excludes configuration from content for $code',
        ({ code }) => {

            expect(discoverLanguageContent(code))
                .not.toHaveProperty('language');
        }
    );

    test.each(configurations)(
        'discovers populated curriculum categories for $code',
        ({ code }) => {

            const content = registry[code].content;

            const expectedCategories = getCategories()
                .filter(category =>
                    Object.hasOwn(content, category.id) &&
                    Array.isArray(content[category.id]) &&
                    content[category.id].length > 0
                )
                .map(category => ({
                    ...category,
                    color: getGroup(category.groupId)?.color
                        ?? '#E7E8FA'
                }));

            expect(registry[code].categories)
                .toEqual(expectedCategories);
        }
    );

});
