
export const createLanguageRegistry = (languageRegistry = {}) => {

    const getRegisteredLanguage = (languageCode) =>
        Object.hasOwn(languageRegistry, languageCode)
            ? languageRegistry[languageCode]
            : null;

    const isLanguageAvailable = (languageCode) =>
        getRegisteredLanguage(languageCode)?.enabled === true;

    const getLanguage = (languageCode) =>
        isLanguageAvailable(languageCode)
            ? getRegisteredLanguage(languageCode)
            : null;

    const getLanguages = () =>
        Object.values(languageRegistry)
            .map(language => ({
                id: language.code,
                code: language.code,
                locale: language.locale,
                language: language.language,
                nativeName: language.nativeName,
                folder: `/${language.code}`,
                flag: language.flag,
                color: language.color,
                direction: language.direction ?? 'ltr',
                order: language.order ?? 999,
                available: isLanguageAvailable(language.code)
            }))
            .sort((a, b) =>
                a.order - b.order ||
                a.language.localeCompare(b.language)
            );

    const getLanguageMetadata = (languageCode) =>
        getLanguages().find(
            language => language.code === languageCode
        ) ?? null;

    const getCategory = (languageCode, categoryId) => {

        const language = getLanguage(languageCode);

        if (!language) {
            return null;
        }

        return language.categories?.find(
            category => category.id === categoryId
        ) ?? null;
    };

    const getCategoryContent = (languageCode, categoryId) => {

        const language = getLanguage(languageCode);
        const category = getCategory(languageCode, categoryId);

        if (!language || !category) {
            return null;
        }

        return Object.hasOwn(
            language.content ?? {},
            categoryId
        )
            ? language.content[categoryId]
            : null;
    };

    const getAvailableLanguages = () =>
        getLanguages()
            .filter(language => language.available)
            .map(language => language.code);

    return {
        getLanguage,
        getLanguages,
        getLanguageMetadata,
        getCategory,
        getCategoryContent,
        getAvailableLanguages,
        isLanguageAvailable
    };
};
