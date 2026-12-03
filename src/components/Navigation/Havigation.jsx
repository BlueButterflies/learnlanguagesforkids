
import { Navbar, Container, Dropdown } from 'react-bootstrap';
import { Link } from 'react-router-dom';

import { getLanguages } from '../Data/languages';
import {
    getLanguageAttributes
} from '../../utils/languageAttributes';
import './Navigation.css';

const Havigation = () => {
    const languages = getLanguages();

    return (
        <Navbar className="learning-navbar">

            <Container className="learning-navbar-container">

                <Link to="/" className="learning-brand">

                    <span
                        className="learning-brand-icon"
                        aria-hidden="true"
                    >
                        🌍
                    </span>

                    <div className="learning-brand-text">
                        <span className="learning-brand-title">
                            Learn Languages
                        </span>

                        <span className="learning-brand-subtitle">
                            for Kids
                        </span>
                    </div>

                </Link>

                <div className="learning-nav-actions">

                    <Link to="/" className="learning-nav-home">
                        Home
                    </Link>

                    <Dropdown align="end">

                        <Dropdown.Toggle
                            id="language-dropdown"
                            className="learning-language-toggle"
                        >
                            <span aria-hidden="true">🌐</span>
                            <span>Languages</span>
                        </Dropdown.Toggle>

                        <Dropdown.Menu className="learning-dropdown-menu">

                            {languages.map(language => (

                                <Dropdown.Item
                                    key={language.id}
                                    as={language.available ? Link : 'span'}
                                    to={language.available
                                        ? language.folder
                                        : undefined}
                                    disabled={!language.available}
                                    className="learning-dropdown-item"
                                >

                                    <img
                                        src={language.flag}
                                        alt=""
                                        className="learning-dropdown-flag"
                                    />

                                    <div className="learning-dropdown-text">

                                        <span {...getLanguageAttributes(language)}>
    {language.nativeName}
</span>

                                        {!language.available && (
                                            <small>Coming soon</small>
                                        )}

                                    </div>

                                </Dropdown.Item>

                            ))}

                        </Dropdown.Menu>

                    </Dropdown>

                </div>

            </Container>

        </Navbar>
    );
};

export default Havigation;
