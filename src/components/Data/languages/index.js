
import languageMetadata from '../dataChoiceLanguage.json';

import englishConfig from './en/language.json';
import englishAlphabet from './en/alphabet.json';
import englishAnimals from './en/animals.json';

const languageRegistry = {
    en: {
        ...englishConfig,

        content: {
            alphabet: englishAlphabet,
            animals: englishAnimals
        }
    }
};

export const getLanguage = (languageCode) => {
    return Object.hasOwn(languageRegistry, languageCode)
        ? languageRegistry[languageCode]
        : null;
};

export const isLanguageAvailable = (languageCode) => {
    return getLanguage(languageCode) !== null;
};

export const getLanguages = () => {
    return languageMetadata.map(language => ({
        ...language,
        available: isLanguageAvailable(language.code)
    }));
};

export const getLanguageMetadata = (languageCode) => {
    return getLanguages().find(
        language => language.code === languageCode
    ) ?? null;
};

export const getCategory = (languageCode, categoryId) => {
    const language = getLanguage(languageCode);

    if (!language) {
        return null;
    }

    return language.categories.find(
        category => category.id === categoryId
    ) ?? null;
};

export const getCategoryContent = (languageCode, categoryId) => {
    const language = getLanguage(languageCode);
    const category = getCategory(languageCode, categoryId);

    if (!language || !category) {
        return null;
    }

    return language.content[categoryId] ?? null;
};

export const getAvailableLanguages = () => {
    return Object.keys(languageRegistry);
};

export default languageRegistry;
