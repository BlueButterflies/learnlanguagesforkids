
import {
    render,
    screen,
    within
} from '@testing-library/react';

import { MemoryRouter } from 'react-router-dom';

import {
    describe,
    test,
    expect
} from 'vitest';

import App from './App';

import {
    getLanguages,
    getLanguage
} from './components/Data/languages';

import { getLearningGroups } from
    './components/Data/languages/learningGroups';

const languages = getLanguages();

const availableLanguages = languages.filter(
    language => language.available
);

const unavailableLanguages = languages.filter(
    language => !language.available
);

const renderApp = (path = '/') => {

    return render(
        <MemoryRouter initialEntries={[path]}>
            <App />
        </MemoryRouter>
    );
};

describe('Dynamic App Catalog Integration', () => {

    test('renders all registered language cards', () => {

        renderApp('/');

        const main = screen.getByRole('main');

        expect(
            within(main).queryAllByRole('article')
        ).toHaveLength(languages.length);
    });

    test('renders links for every available language', () => {

        renderApp('/');

        const main = screen.getByRole('main');

        availableLanguages.forEach(language => {

            expect(
                within(main).getByRole('link', {
                    name: `Start learning ${language.language}`
                })
            ).toHaveAttribute(
                'href',
                `/${language.code}`
            );
        });
    });

    test('shows coming soon for every unavailable language', () => {

        renderApp('/');

        const main = screen.getByRole('main');

        expect(
            within(main).queryAllByText('Coming soon')
        ).toHaveLength(
            unavailableLanguages.length
        );
    });

    test('renders the native names of all languages', () => {

        renderApp('/');

        const main = screen.getByRole('main');

        languages.forEach(language => {

            expect(
                within(main).getAllByRole('heading', {
                    name: language.nativeName
                }).length
            ).toBeGreaterThan(0);
        });
    });

    test.each(languages)(
        'handles the language route for $code',
        metadata => {

            renderApp(`/${metadata.code}`);

            if (!metadata.available) {

                expect(
                    screen.getByText('Language not available')
                ).toBeInTheDocument();

                return;
            }

            const language = getLanguage(metadata.code);

            expect(
                screen.getByRole('heading', {
                    name: language.title,
                    level: 1
                })
            ).toBeInTheDocument();
        }
    );

    test.each(languages)(
        'respects category availability for $code',
        metadata => {

            renderApp(`/${metadata.code}`);

            if (!metadata.available) {

                expect(
                    screen.queryAllByRole('link', {
                        name: /^Start learning /
                    })
                ).toHaveLength(0);

                return;
            }

            const language = getLanguage(metadata.code);

            const main = screen.getByRole('main');

            const categoryLinks =
                within(main).queryAllByRole('link', {
                    name: /^Start learning /
                });

            expect(categoryLinks).toHaveLength(
                language.categories.length
            );

            language.categories.forEach(category => {

                expect(
                    within(main).getByRole('link', {
                        name: `Start learning ${category.title}`
                    })
                ).toHaveAttribute(
                    'href',
                    `/${metadata.code}/${category.id}`
                );
            });
        }
    );

    test.each(languages)(
        'respects learning groups for $code',
        metadata => {

            renderApp(`/${metadata.code}`);

            if (!metadata.available) {

                expect(
                    screen.getByText('Language not available')
                ).toBeInTheDocument();

                return;
            }

            const language = getLanguage(metadata.code);

            const groups = getLearningGroups(language);

            const main = screen.getByRole('main');

            const learningSection =
                within(main).getByRole('region', {
                    name: "Let's learn!"
                });

            expect(
                within(learningSection).queryAllByRole('region')
            ).toHaveLength(groups.length);

            groups.forEach(group => {

                expect(
                    within(learningSection).getByRole('region', {
                        name: group.title
                    })
                ).toBeInTheDocument();
            });
        }
    );

    test.each(languages)(
        'respects story availability for $code',
        metadata => {

            renderApp(`/${metadata.code}`);

            if (!metadata.available) {

                expect(
                    screen.queryByRole('heading', {
                        name: 'Story time'
                    })
                ).not.toBeInTheDocument();

                return;
            }

            const language = getLanguage(metadata.code);

            const main = screen.getByRole('main');

            if (!language.stories) {

                expect(
                    within(main).queryByRole('heading', {
                        name: 'Story time'
                    })
                ).not.toBeInTheDocument();

                return;
            }

            expect(
                within(main).getByRole('heading', {
                    name: language.stories.title
                })
            ).toBeInTheDocument();

            if (language.stories.available) {

                expect(
                    within(main).getByRole('link', {
                        name: 'Explore stories'
                    })
                ).toHaveAttribute(
                    'href',
                    `/${metadata.code}/stories`
                );
            }
            else {

                expect(
                    within(main).getByText('Coming soon')
                ).toBeInTheDocument();
            }
        }
    );

});
