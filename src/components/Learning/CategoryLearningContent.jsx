
import { useState } from 'react';
import { Link } from 'react-router-dom';

import AlphabetCard from './AlphabetCard';
import VocabularyCard from './VocabularyCard';
import PhraseCard from './PhraseCard';
import LearningLevelSelector from './LearningLevelSelector';

import AudioSettings from '../Audio/AudioSettings';

import useAudioPreferences from '../../hooks/useAudioPreferences';

import {
    getAvailableLevels,
    getDefaultLevel,
    getItemsByLevel
} from '../Data/languages/learningLevels';

import CategoryNotFound from './CategoryNotFound';

const cardColors = [
    '#DFEAF6',
    '#E3EDDF',
    '#F5E9CE',
    '#F2E0E5',
    '#E7E8FA'
];

const categoryComponents = {
    alphabet: AlphabetCard,
    vocabulary: VocabularyCard,
    phrase: PhraseCard
};

const categoryDescriptions = {
    alphabet: 'Discover letters and have fun learning!',
    vocabulary: 'Discover new words!',
    phrase: 'Discover useful phrases and expressions!'
};

const CategoryLearningContent = ({
    language,
    category,
    items
}) => {

    const {
        hoverEnabled,
        setHoverEnabled
    } = useAudioPreferences();

    const availableLevels = getAvailableLevels(items);

    const [selectedLevel, setSelectedLevel] = useState(
        () => getDefaultLevel(items)
    );

    const CardComponent = Object.hasOwn(
        categoryComponents,
        category.type
    )
        ? categoryComponents[category.type]
        : null;

    const filteredItems = getItemsByLevel(
        items,
        selectedLevel
    );

    const handleLevelChange = (levelNumber) => {

        const isAvailable = availableLevels.some(
            level => level.level === levelNumber
        );

        if (!isAvailable || levelNumber === selectedLevel) {
            return;
        }

        if (typeof window !== 'undefined') {
            window.speechSynthesis?.cancel();
        }

        setSelectedLevel(levelNumber);
    };

    if (!CardComponent || availableLevels.length === 0) {
        return (
            <CategoryNotFound
                languageCode={language.code}
            />
        );
    }

    return (

        <main className="learning-language-page learning-category-page">

            <Link
                to={`/${language.code}`}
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
                    {categoryDescriptions[category.type]}
                </p>

            </header>

            <LearningLevelSelector
                levels={availableLevels}
                selectedLevel={selectedLevel}
                onLevelChange={handleLevelChange}
            />

            <AudioSettings
                hoverEnabled={hoverEnabled}
                onHoverChange={setHoverEnabled}
            />

            <div
                className={`learning-items-grid learning-grid-${category.type}`}
                
            >

                {filteredItems.map((item, index) => (

                    <CardComponent
                        key={`${language.code}-${category.id}-${item.id}`}
                        item={item}
                        locale={language.locale}
                        direction={language.direction}
                        hoverEnabled={hoverEnabled}
                        color={
                            cardColors[index % cardColors.length]
                        }
                    />

                ))}

            </div>

        </main>

    );
};

export default CategoryLearningContent;
