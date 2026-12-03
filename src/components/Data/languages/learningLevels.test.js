
import {
    describe,
    test,
    expect
} from 'vitest';

import {
    getItemLevel,
    getItemsByLevel,
    getAvailableLevels,
    getDefaultLevel
} from './learningLevels';

const sampleItems = [
    {
        id: 'dog',
        word: 'Dog'
    },
    {
        id: 'cat',
        word: 'Cat',
        level: 1
    },
    {
        id: 'fox',
        word: 'Fox',
        level: 2
    },
    {
        id: 'owl',
        word: 'Owl',
        level: 2
    },
    {
        id: 'chameleon',
        word: 'Chameleon',
        level: 3
    }
];

describe('getItemLevel', () => {

    test('returns an explicitly assigned level', () => {
        expect(getItemLevel({ level: 3 })).toBe(3);
    });

    test('defaults to level one', () => {
        expect(getItemLevel({ id: 'dog' })).toBe(1);
    });

    test('handles undefined items', () => {
        expect(getItemLevel()).toBe(1);
    });

    test('handles null items', () => {
        expect(getItemLevel(null)).toBe(1);
    });

});

describe('getItemsByLevel', () => {

    test('includes items without an explicit level', () => {

        const items = getItemsByLevel(sampleItems, 1);

        expect(items.map(item => item.id))
            .toEqual(['dog', 'cat']);
    });

    test('filters level two items', () => {

        const items = getItemsByLevel(sampleItems, 2);

        expect(items.map(item => item.id))
            .toEqual(['fox', 'owl']);
    });

    test('filters level three items', () => {

        const items = getItemsByLevel(sampleItems, 3);

        expect(items.map(item => item.id))
            .toEqual(['chameleon']);
    });

    test('returns no items for an empty level', () => {

        expect(getItemsByLevel(sampleItems, 5))
            .toEqual([]);
    });

    test('handles an empty collection', () => {

        expect(getItemsByLevel([], 1))
            .toEqual([]);
    });

    test('handles undefined collections', () => {

        expect(getItemsByLevel(undefined, 1))
            .toEqual([]);
    });

    test('handles null collections', () => {

        expect(getItemsByLevel(null, 1))
            .toEqual([]);
    });

});

describe('getAvailableLevels', () => {

    test('returns only populated levels', () => {

        const levels = getAvailableLevels(sampleItems);

        expect(levels.map(level => level.level))
            .toEqual([1, 2, 3]);
    });

    test('returns the correct item counts', () => {

        const levels = getAvailableLevels(sampleItems);

        expect(levels.map(level => level.itemCount))
            .toEqual([2, 2, 1]);
    });

    test('includes curriculum metadata', () => {

        const levels = getAvailableLevels(sampleItems);

        expect(levels[0]).toMatchObject({
            id: 'beginner',
            level: 1,
            title: 'Beginner',
            icon: '🌱',
            color: '#E3EDDF',
            itemCount: 2
        });
    });

    test('preserves curriculum level order', () => {

        const levels = getAvailableLevels(
            [...sampleItems].reverse()
        );

        expect(levels.map(level => level.level))
            .toEqual([1, 2, 3]);
    });

    test('supports non-consecutive levels', () => {

        const levels = getAvailableLevels([
            { id: 'first', level: 2 },
            { id: 'second', level: 5 }
        ]);

        expect(levels.map(level => level.level))
            .toEqual([2, 5]);
    });

    test('handles empty content', () => {

        expect(getAvailableLevels([]))
            .toEqual([]);
    });

    test('handles missing content', () => {

        expect(getAvailableLevels())
            .toEqual([]);
    });

    test('supports alphabet content', () => {

        const levels = getAvailableLevels([
            { id: 'a', letter: 'A' },
            { id: 'b', letter: 'B' }
        ]);

        expect(levels[0].itemCount).toBe(2);
    });

    test('supports phrase content', () => {

        const levels = getAvailableLevels([
            {
                id: 'hello',
                phrase: 'Hello!',
                level: 1
            }
        ]);

        expect(levels[0].itemCount).toBe(1);
    });

    test('does not modify original content', () => {

        const original = JSON.stringify(sampleItems);

        getAvailableLevels(sampleItems);

        expect(JSON.stringify(sampleItems))
            .toBe(original);
    });

});

describe('getDefaultLevel', () => {

    test('returns the first available level', () => {

        expect(getDefaultLevel(sampleItems))
            .toBe(1);
    });

    test('supports content starting at a higher level', () => {

        expect(getDefaultLevel([
            { id: 'example', level: 3 }
        ])).toBe(3);
    });

    test('returns null for empty content', () => {

        expect(getDefaultLevel([]))
            .toBeNull();
    });

    test('returns null for missing content', () => {

        expect(getDefaultLevel())
            .toBeNull();
    });

});
