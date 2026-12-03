
import { discoverCategories } from './categoryDiscovery';

export const createLanguageDiscovery = (
    languageModules = {},
    contentModules = {}
) => {

    const discoverLanguages = () => {

        return Object.entries(languageModules).map(
            ([path, config]) => {

                const languageCode = path.split('/')[1];

                return {
                    ...config,
                    code: languageCode
                };
            }
        );
    };

    const discoverLanguageContent = (languageCode) => {

        const prefix = `./${languageCode}/`;

        const content = Object.entries(contentModules)
            .filter(([path]) =>
                path.startsWith(prefix) &&
                !path.endsWith('/language.json')
            )
            .map(([path, data]) => {

                const fileName = path.split('/').pop();

                const categoryId = fileName.replace(
                    /\.json$/,
                    ''
                );

                return [categoryId, data];
            });

        return Object.fromEntries(content);
    };

    const discoverLanguageRegistry = () => {

        return Object.fromEntries(
            discoverLanguages().map(language => {

                const content = discoverLanguageContent(
                    language.code
                );

                const categories = discoverCategories(content);

                return [
                    language.code,
                    {
                        ...language,
                        categories,
                        content
                    }
                ];
            })
        );
    };

    return {
        discoverLanguages,
        discoverLanguageContent,
        discoverLanguageRegistry
    };
};
