
import { describe, test, expect } from 'vitest';

import { discoverCategories } from './categoryDiscovery';

describe('Automatic Category Discovery', () => {

    const sampleContent = {
        animals: [
            {
                id: 'dog',
                word: 'Dog',
                icon: '🐶'
            }
        ],
        colors: [
            {
                id: 'red',
                word: 'Red',
                icon: '🔴'
            }
        ]
    };

    test('discovers categories from available content', () => {
        expect(
            discoverCategories(sampleContent)
        ).toHaveLength(2);
    });

    test('uses category metadata from the curriculum', () => {
        expect(
            discoverCategories(sampleContent)
        ).toContainEqual(
            expect.objectContaining({
                id: 'animals',
                title: 'Animals',
                icon: '🐶',
                type: 'vocabulary',
                groupId: 'nature'
            })
        );
    });

    test('inherits category colors from learning groups', () => {
        expect(
            discoverCategories(sampleContent)
        ).toContainEqual(
            expect.objectContaining({
                id: 'animals',
                color: '#E3EDDF'
            })
        );
    });

    test('ignores categories without content', () => {
        expect(
            discoverCategories({
                animals: []
            })
        ).toEqual([]);
    });

    test('ignores unknown categories', () => {
        expect(
            discoverCategories({
                unknown: [{ id: 'example' }]
            })
        ).toEqual([]);
    });

    test('ignores content that is not an array', () => {
        expect(
            discoverCategories({
                animals: 'invalid'
            })
        ).toEqual([]);
    });

    test('handles empty content', () => {
        expect(
            discoverCategories({})
        ).toEqual([]);
    });

    test('handles undefined content', () => {
        expect(
            discoverCategories()
        ).toEqual([]);
    });

    test('handles null content', () => {
        expect(
            discoverCategories(null)
        ).toEqual([]);
    });

    test('follows the universal curriculum order', () => {
        const categories = discoverCategories(sampleContent);

        expect(
            categories.map(category => category.id)
        ).toEqual(['colors', 'animals']);
    });

    test('does not modify the original content', () => {
        const original = JSON.stringify(sampleContent);

        discoverCategories(sampleContent);

        expect(
            JSON.stringify(sampleContent)
        ).toBe(original);
    });

    
    test('discovers alphabet categories', () => {

        const categories = discoverCategories({
            alphabet: [
                {
                    id: 'a',
                    letter: 'A'
                }
            ]
        });

        expect(categories)
            .toContainEqual(
                expect.objectContaining({
                    id: 'alphabet',
                    type: 'alphabet'
                })
            );
    });

    test('discovers phrase categories', () => {

        const categories = discoverCategories({
            greetings: [
                {
                    id: 'hello',
                    phrase: 'Hello!'
                }
            ]
        });

        expect(categories)
            .toContainEqual(
                expect.objectContaining({
                    id: 'greetings',
                    type: 'phrase'
                })
            );
    });

    test('supports mixed learning content types', () => {

        const categories = discoverCategories({
            alphabet: [
                {
                    id: 'a',
                    letter: 'A'
                }
            ],
            animals: [
                {
                    id: 'dog',
                    word: 'Dog'
                }
            ],
            greetings: [
                {
                    id: 'hello',
                    phrase: 'Hello!'
                }
            ]
        });

        expect(
            categories.map(category => category.type)
        ).toEqual([
            'alphabet',
            'vocabulary',
            'phrase'
        ]);
    });

    test('returns no categories when all content is empty', () => {

        expect(
            discoverCategories({
                alphabet: [],
                animals: [],
                greetings: []
            })
        ).toEqual([]);
    });

    test('includes only populated known categories', () => {

        const categories = discoverCategories({
            alphabet: [],
            animals: [
                {
                    id: 'dog',
                    word: 'Dog'
                }
            ],
            greetings: [],
            'unknown-category': [
                {
                    id: 'example'
                }
            ]
        });

        expect(
            categories.map(category => category.id)
        ).toEqual(['animals']);
    });

    test('ignores inherited content properties', () => {

        const content = Object.create({
            animals: [
                {
                    id: 'dog',
                    word: 'Dog'
                }
            ]
        });

        expect(discoverCategories(content))
            .toEqual([]);
    });

});
