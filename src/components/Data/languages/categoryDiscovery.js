
import {
    getCategories,
    getGroup
} from '../curriculum';

export const discoverCategories = (content = {}) => {

    if (!content || typeof content !== 'object') {
        return [];
    }

    return getCategories()
        .filter(category => {

            if (!Object.hasOwn(content, category.id)) {
                return false;
            }

            const items = content[category.id];

            return Array.isArray(items) &&
                items.length > 0;
        })
        .map(category => {

            const group = getGroup(category.groupId);

            return {
                ...category,
                color: group?.color ?? '#E7E8FA'
            };
        });
};
