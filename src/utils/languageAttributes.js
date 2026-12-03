
export const getLanguageDirection = (language) => {

    return language?.direction === 'rtl'
        ? 'rtl'
        : 'ltr';

};

export const getLanguageLocale = (language) => {

    const locale = language?.locale;

    if (
        typeof locale !== 'string' ||
        locale.trim().length === 0
    ) {
        return undefined;
    }

    try {

        return Intl.getCanonicalLocales(locale)[0];

    } catch {

        return undefined;

    }

};

export const getLanguageAttributes = (language) => ({

    lang: getLanguageLocale(language),

    dir: getLanguageDirection(language)

});
