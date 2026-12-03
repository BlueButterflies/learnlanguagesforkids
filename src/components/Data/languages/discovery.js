
import { createLanguageDiscovery } from './createLanguageDiscovery';

const languageModules = import.meta.glob(
    './*/language.json',
    {
        eager: true,
        import: 'default'
    }
);

const contentModules = import.meta.glob(
    './*/*.json',
    {
        eager: true,
        import: 'default'
    }
);

export const {
    discoverLanguages,
    discoverLanguageContent,
    discoverLanguageRegistry
} = createLanguageDiscovery(
    languageModules,
    contentModules
);
