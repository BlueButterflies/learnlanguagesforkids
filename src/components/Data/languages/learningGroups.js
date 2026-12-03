
import { getGroups } from '../curriculum';

export const getLearningGroups = (language) => {

    if (!Array.isArray(language?.categories)) {
        return [];
    }

    return getGroups()
        .map(group => ({
            ...group,

            categories: language.categories.filter(
                category => category.groupId === group.id
            )
        }))
        .filter(group => group.categories.length > 0);
};
