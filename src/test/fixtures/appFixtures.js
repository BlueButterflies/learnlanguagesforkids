
import { createLanguageFixtures } from './languageFixtures';

import { discoverCategories } from
    '../../components/Data/languages/categoryDiscovery';

export const createAppFixtures = () => {

    const languages = createLanguageFixtures();

    return Object.fromEntries(
        Object.entries(languages).map(
            ([code, language]) => [

                code,

                {
                    ...language,

                    title: `Learn ${language.language}`,

                    description: 'Choose your next adventure.',

                    categories: discoverCategories(
                        language.content
                    ),

                    stories: {
                        title: 'Fairy Tales',

                        description:
                            `Discover magical stories in ${language.language}.`,

                        icon: '📖',

                        color: '#E7E8FA',

                        available: false
                    }
                }
            ]
        )
    );
};
