
import { Link } from 'react-router-dom';
import {
    getLanguageAttributes
} from '../../utils/languageAttributes';

const LanguageCard = ({ language }) => {

    return (
        <article
            className="language-card"
            style={{ backgroundColor: language.color }}
        >

            <img
                className="language-flag"
                src={language.flag}
                alt={`${language.language} flag`}
                loading="lazy"
            />

            <h3
    className="language-name"
    {...getLanguageAttributes(language)}
>
    {language.nativeName}
</h3>

            {language.nativeName !== language.language && (
                <p className="language-translation">
                    {language.language}
                </p>
            )}

            {language.available ? (

                <Link
                    to={language.folder}
                    className="language-button"
                    aria-label={`Start learning ${language.language}`}
                >
                    Start learning →
                </Link>

            ) : (

                <span className="language-coming-soon">
                    Coming soon
                </span>

            )}

        </article>
    );
};

export default LanguageCard;
