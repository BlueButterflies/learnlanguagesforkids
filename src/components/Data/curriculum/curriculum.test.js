
import { describe, test, expect } from 'vitest';

import {
    getGroups,
    getGroup,
    getLevels,
    getLevel,
    getCategories,
    getCurriculumCategory,
    getCategoriesByGroup,
    getCategoriesByType,
    getCurriculum
} from './index';

describe('Curriculum Groups', () => {

    test('contains at least 10 learning groups', () => {
        expect(getGroups().length).toBeGreaterThanOrEqual(10);
    });

    test('returns groups in the correct order', () => {
        const orders = getGroups().map(group => group.order);

        expect(orders).toEqual(
            [...orders].sort((a, b) => a - b)
        );
    });

    test('returns a group by ID', () => {
        expect(getGroup('foundations')).toMatchObject({
            id: 'foundations',
            title: 'Foundations'
        });
    });

    test('returns null for an unknown group', () => {
        expect(getGroup('unknown')).toBeNull();
    });

    test('contains unique group IDs', () => {
        const ids = getGroups().map(group => group.id);

        expect(new Set(ids).size).toBe(ids.length);
    });

    test('contains valid group properties', () => {
        getGroups().forEach(group => {
            expect(group.id).toMatch(/^[a-z0-9-]+$/);
            expect(group.title.trim()).not.toBe('');
            expect(group.icon.trim()).not.toBe('');
            expect(group.color).toMatch(/^#[0-9A-Fa-f]{6}$/);
            expect(Number.isInteger(group.order)).toBe(true);
        });
    });

});

describe('Curriculum Levels', () => {

    test('contains five learning levels', () => {
        expect(getLevels()).toHaveLength(5);
    });

    test('returns levels in the correct order', () => {
        expect(
            getLevels().map(level => level.level)
        ).toEqual([1, 2, 3, 4, 5]);
    });

    test('returns Beginner as level one', () => {
        expect(getLevel(1)).toMatchObject({
            id: 'beginner',
            title: 'Beginner'
        });
    });

    test('returns Expert as level five', () => {
        expect(getLevel(5)).toMatchObject({
            id: 'expert',
            title: 'Expert'
        });
    });

    test('returns null for invalid levels', () => {
        expect(getLevel(0)).toBeNull();
        expect(getLevel(6)).toBeNull();
    });

    test('contains unique level IDs', () => {
        const ids = getLevels().map(level => level.id);

        expect(new Set(ids).size).toBe(ids.length);
    });

    test('contains valid level properties', () => {
        getLevels().forEach(level => {
            expect(level.id).toMatch(/^[a-z0-9-]+$/);
            expect(level.title.trim()).not.toBe('');
            expect(level.description.trim()).not.toBe('');
            expect(level.icon.trim()).not.toBe('');
            expect(level.color).toMatch(/^#[0-9A-Fa-f]{6}$/);
        });
    });

});

describe('Curriculum Categories', () => {

    test('contains at least 50 categories', () => {
        expect(getCategories().length).toBeGreaterThanOrEqual(50);
    });

    test('contains unique category IDs', () => {
        const ids = getCategories().map(category => category.id);

        expect(new Set(ids).size).toBe(ids.length);
    });

    test('returns a category by ID', () => {
        expect(
            getCurriculumCategory('animals')
        ).toMatchObject({
            id: 'animals',
            title: 'Animals',
            groupId: 'nature',
            type: 'vocabulary'
        });
    });

    test('returns null for an unknown category', () => {
        expect(
            getCurriculumCategory('unknown')
        ).toBeNull();
    });

    test('assigns every category to an existing group', () => {
        getCategories().forEach(category => {
            expect(
                getGroup(category.groupId)
            ).not.toBeNull();
        });
    });

    test('contains only supported content types', () => {
        const supportedTypes = [
            'alphabet',
            'vocabulary',
            'phrase'
        ];

        getCategories().forEach(category => {
            expect(supportedTypes).toContain(category.type);
        });
    });

    test('contains valid category properties', () => {
        getCategories().forEach(category => {
            expect(category.id).toMatch(/^[a-z0-9-]+$/);
            expect(category.title.trim()).not.toBe('');
            expect(category.icon.trim()).not.toBe('');
        });
    });

    test('returns categories belonging to a group', () => {
        const categories = getCategoriesByGroup('foundations');

        expect(categories.length).toBeGreaterThanOrEqual(5);

        categories.forEach(category => {
            expect(category.groupId).toBe('foundations');
        });
    });

    test('returns an empty array for an unknown group', () => {
        expect(
            getCategoriesByGroup('unknown')
        ).toEqual([]);
    });

    test('returns vocabulary categories', () => {
        const categories = getCategoriesByType('vocabulary');

        expect(categories.length).toBeGreaterThanOrEqual(44);

        categories.forEach(category => {
            expect(category.type).toBe('vocabulary');
        });
    });

    test('returns phrase categories', () => {
        const categories = getCategoriesByType('phrase');

        expect(categories.length).toBeGreaterThanOrEqual(5);

        categories.forEach(category => {
            expect(category.type).toBe('phrase');
        });
    });

    test('returns alphabet categories', () => {
        const categories = getCategoriesByType('alphabet');

        expect(categories).toContainEqual(
            expect.objectContaining({
                id: 'alphabet',
                type: 'alphabet'
            })
        );
    });

    test('returns an empty array for an unknown type', () => {
        expect(
            getCategoriesByType('unknown')
        ).toEqual([]);
    });

});

describe('Complete Curriculum', () => {

    test('returns all learning groups', () => {
        expect(getCurriculum()).toHaveLength(
            getGroups().length
        );
    });

    test('assigns categories to every group', () => {
        getCurriculum().forEach(group => {
            expect(group.categories.length).toBeGreaterThan(0);

            group.categories.forEach(category => {
                expect(category.groupId).toBe(group.id);
            });
        });
    });

    test('includes every category exactly once', () => {
        const categories = getCurriculum().flatMap(
            group => group.categories
        );

        const ids = categories.map(category => category.id);

        expect(ids.length).toBe(getCategories().length);
        expect(new Set(ids).size).toBe(ids.length);
    });

    test('returns independent category arrays', () => {
        const categories = getCategories();

        categories.pop();

        expect(getCategories().length).toBe(
            categories.length + 1
        );
    });

});
