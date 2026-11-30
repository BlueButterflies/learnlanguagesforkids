
import { Link, useParams } from 'react-router-dom';

import {
    getLanguage,
    getCategory,
    getCategoryContent
} from '../Data/languages';

import LanguageNotFound from '../Languages/LanguageNotFound';
import CategoryNotFound from './CategoryNotFound';

import AlphabetCard from './AlphabetCard';
import VocabularyCard from './VocabularyCard';

import AudioSettings from '../Audio/AudioSettings';
import useAudioPreferences from '../../hooks/useAudioPreferences';

import '../Languages/Languages.css';
import './Learning.css';

const cardColors = [
    '#DFEAF6',
    '#E3EDDF',
    '#F5E9CE',
    '#F2E0E5',
    '#E7E8FA'
];

const categoryComponents = {
    alphabet: AlphabetCard,
    vocabulary: VocabularyCard
};

const CategoryPage = () => {

    const {
        language: languageCode,
        category: categoryId
    } = useParams();

    const {
        hoverEnabled,
        setHoverEnabled
    } = useAudioPreferences();

    const language = getLanguage(languageCode);

    if (!language) {
        return <LanguageNotFound />;
    }

    const category = getCategory(
        languageCode,
        categoryId
    );

    const content = getCategoryContent(
        languageCode,
        categoryId
    );

    if (!category || !Array.isArray(content)) {
        return (
            <CategoryNotFound
                languageCode={languageCode}
            />
        );
    }

    const CardComponent = Object.hasOwn(
        categoryComponents,
        category.type
    )
        ? categoryComponents[category.type]
        : null;

    if (!CardComponent) {
        return (
            <CategoryNotFound
                languageCode={languageCode}
            />
        );
    }

    return (
        <main className="learning-language-page learning-category-page">

            <Link
                to={`/${languageCode}`}
                className="learning-back-link"
            >
                ← Back to learning
            </Link>

            <header
                className="learning-category-hero"
                style={{
                    backgroundColor: category.color
                }}
            >

                <div
                    className="learning-category-hero-icon"
                    aria-hidden="true"
                >
                    {category.icon}
                </div>

                <h1>{category.title}</h1>

                <p>
                    {category.type === 'alphabet'
                        ? 'Discover letters and have fun learning!'
                        : 'Discover new words!'
                    }
                </p>

            </header>

            <AudioSettings
                hoverEnabled={hoverEnabled}
                onHoverChange={setHoverEnabled}
            />

            <div
                className={`learning-items-grid learning-grid-${category.type}`}
                lang={language.locale}
            >
                {content.map((item, index) => (
                    <CardComponent
                        key={`${languageCode}-${categoryId}-${item.id}`}
                        item={item}
                        locale={language.locale}
                        hoverEnabled={hoverEnabled}
                        color={
                            cardColors[
                                index % cardColors.length
                            ]
                        }
                    />
                ))}
            </div>

        </main>
    );
};

export default CategoryPage;
