
import { createLanguageFixtures } from './languageFixtures';

export const createDiscoveryFixtures = () => {

    const languages = createLanguageFixtures();

    const languageModules = {};
    const contentModules = {};

    Object.entries(languages).forEach(
        ([languageCode, language]) => {

            const {
                categories,
                content,
                ...configuration
            } = language;

            const configurationPath =
                `./${languageCode}/language.json`;

            languageModules[configurationPath] =
                configuration;

            contentModules[configurationPath] =
                configuration;

            Object.entries(content).forEach(
                ([categoryId, items]) => {

                    const contentPath =
                        `./${languageCode}/${categoryId}.json`;

                    contentModules[contentPath] = items;
                }
            );
        }
    );

    return {
        languageModules,
        contentModules
    };
};
