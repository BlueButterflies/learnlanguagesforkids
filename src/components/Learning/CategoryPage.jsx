
import { useParams } from 'react-router-dom';

import {
    getLanguage,
    getCategory,
    getCategoryContent
} from '../Data/languages';

import LanguageNotFound from '../Languages/LanguageNotFound';
import CategoryNotFound from './CategoryNotFound';
import CategoryLearningContent from './CategoryLearningContent';

import '../Languages/Languages.css';
import './Learning.css';

const CategoryPage = () => {

    const {
        language: languageCode,
        category: categoryId
    } = useParams();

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

    return (

        <CategoryLearningContent
            key={`${languageCode}/${categoryId}`}
            language={language}
            category={category}
            items={content}
        />

    );
};

export default CategoryPage;
