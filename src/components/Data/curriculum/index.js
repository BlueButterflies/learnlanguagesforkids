
import groups from './groups.json';
import levels from './levels.json';
import categories from './categories.json';

export {
    groups,
    levels,
    categories
};

export const getGroups = () =>
    [...groups].sort((a, b) => a.order - b.order);

export const getGroup = (groupId) =>
    groups.find(group => group.id === groupId) ?? null;

export const getLevels = () =>
    [...levels].sort((a, b) => a.level - b.level);

export const getLevel = (levelNumber) =>
    levels.find(level => level.level === levelNumber) ?? null;

export const getCategories = () =>
    [...categories];

export const getCurriculumCategory = (categoryId) =>
    categories.find(category => category.id === categoryId) ?? null;

export const getCategoriesByGroup = (groupId) =>
    categories.filter(category => category.groupId === groupId);

export const getCategoriesByType = (type) =>
    categories.filter(category => category.type === type);

export const getCurriculum = () =>
    getGroups().map(group => ({
        ...group,
        categories: getCategoriesByGroup(group.id)
    }));
