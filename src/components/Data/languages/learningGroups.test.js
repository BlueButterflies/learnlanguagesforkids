
import {
    describe,
    test,
    expect
} from 'vitest';

import { getLearningGroups } from './learningGroups';

const sampleLanguage = {
    code: 'example',
    categories: [
        {
            id: 'alphabet',
            groupId: 'foundations',
            title: 'Alphabet'
        },
        {
            id: 'animals',
            groupId: 'nature',
            title: 'Animals'
        },
        {
            id: 'colors',
            groupId: 'foundations',
            title: 'Colors'
        }
    ]
};

describe('Learning Groups', () => {

    test('returns groups containing categories', () => {
        const groups = getLearningGroups(sampleLanguage);

        expect(groups).toHaveLength(2);
    });

    test('includes foundations group', () => {
        const groups = getLearningGroups(sampleLanguage);

        expect(
            groups.some(group => group.id === 'foundations')
        ).toBe(true);
    });

    test('includes nature group', () => {
        const groups = getLearningGroups(sampleLanguage);

        expect(
            groups.some(group => group.id === 'nature')
        ).toBe(true);
    });

    test('excludes empty groups', () => {
        const groups = getLearningGroups(sampleLanguage);

        expect(
            groups.every(group => group.categories.length > 0)
        ).toBe(true);
    });

    test('assigns categories to the correct group', () => {
        const groups = getLearningGroups(sampleLanguage);

        const foundations = groups.find(
            group => group.id === 'foundations'
        );

        expect(
            foundations.categories.map(category => category.id)
        ).toEqual(['alphabet', 'colors']);
    });

    test('preserves curriculum group order', () => {
        const groups = getLearningGroups({
            categories: [...sampleLanguage.categories].reverse()
        });

        expect(groups.map(group => group.id))
            .toEqual(['foundations', 'nature']);
    });

    test('includes group metadata', () => {
        const groups = getLearningGroups(sampleLanguage);

        expect(groups[0]).toMatchObject({
            id: 'foundations',
            title: 'Foundations',
            icon: '🔤',
            color: '#DFEAF6'
        });
    });

    test('handles empty categories', () => {
        expect(
            getLearningGroups({ categories: [] })
        ).toEqual([]);
    });

    test('handles missing categories', () => {
        expect(getLearningGroups({})).toEqual([]);
    });

    test('handles null language', () => {
        expect(getLearningGroups(null)).toEqual([]);
    });

    test('handles undefined language', () => {
        expect(getLearningGroups()).toEqual([]);
    });

    test('ignores unknown groups', () => {
        expect(
            getLearningGroups({
                categories: [
                    {
                        id: 'example',
                        groupId: 'unknown'
                    }
                ]
            })
        ).toEqual([]);
    });

    test('does not modify original categories', () => {
        const original = JSON.stringify(sampleLanguage);

        getLearningGroups(sampleLanguage);

        expect(JSON.stringify(sampleLanguage))
            .toBe(original);
    });

    test('supports additional curriculum categories', () => {
        const groups = getLearningGroups({
            categories: [
                ...sampleLanguage.categories,
                {
                    id: 'fruits',
                    groupId: 'food-and-drinks',
                    title: 'Fruits'
                }
            ]
        });

        expect(groups.map(group => group.id))
            .toEqual([
                'foundations',
                'nature',
                'food-and-drinks'
            ]);
    });

});
