
import { getLevels } from '../curriculum';

export const getItemLevel = (item) => {
    return item?.level ?? 1;
};

export const getItemsByLevel = (items, levelNumber) => {

    if (!Array.isArray(items)) {
        return [];
    }

    return items.filter(
        item => getItemLevel(item) === levelNumber
    );
};

export const getAvailableLevels = (items) => {

    if (!Array.isArray(items)) {
        return [];
    }

    return getLevels()
        .map(level => ({
            ...level,

            itemCount: getItemsByLevel(
                items,
                level.level
            ).length
        }))
        .filter(level => level.itemCount > 0);
};

export const getDefaultLevel = (items) => {

    const availableLevels = getAvailableLevels(items);

    return availableLevels[0]?.level ?? null;
};
