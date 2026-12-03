
import { discoverLanguageRegistry } from './discovery';

import { createLanguageRegistry } from './createLanguageRegistry';

const languageRegistry = discoverLanguageRegistry();

export const {
    getLanguage,
    getLanguages,
    getLanguageMetadata,
    getCategory,
    getCategoryContent,
    getAvailableLanguages,
    isLanguageAvailable
} = createLanguageRegistry(languageRegistry);

export default languageRegistry;
