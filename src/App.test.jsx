
import {
    render,
    screen,
    fireEvent,
    within
} from '@testing-library/react';

import { MemoryRouter } from 'react-router-dom';

import {
    describe,
    test,
    expect,
    vi,
    beforeEach
} from 'vitest';

import App from './App';

import { createAppFixtures } from
    './test/fixtures/appFixtures';

vi.mock('./components/Data/languages', async () => {

    const { createLanguageRegistry } = await import(
        './components/Data/languages/createLanguageRegistry'
    );

    const { createAppFixtures } = await import(
        './test/fixtures/appFixtures'
    );

    const fixtures = createAppFixtures();

    return {
        default: fixtures,
        ...createLanguageRegistry(fixtures)
    };
});

const renderApp = (path = '/') => {

    return render(
        <MemoryRouter initialEntries={[path]}>
            <App />
        </MemoryRouter>
    );
};

describe('Learn Languages for Kids - App Integration', () => {

    let fixtures;

    beforeEach(() => {
        localStorage.clear();
        fixtures = createAppFixtures();
    });

    test('renders the homepage', () => {

        renderApp('/');

        expect(
            screen.getByRole('heading', {
                name: 'Choose your language'
            })
        ).toBeInTheDocument();
    });

    test('renders available learning categories', () => {

        renderApp('/en');

        const main = screen.getByRole('main');

        expect(
            within(main).getByText('Alphabet')
        ).toBeInTheDocument();

        expect(
            within(main).getByText('Animals')
        ).toBeInTheDocument();
    });

    test('renders vocabulary content', () => {

        renderApp('/en/animals');

        const main = screen.getByRole('main');

        fixtures.en.content.animals.forEach(item => {

            expect(
    within(main).getByRole('heading', {
        name: item.word,
        level: 2
    })
).toBeVisible();
        });
    });

    test('renders every vocabulary card', () => {

        renderApp('/en/animals');

        const main = screen.getByRole('main');

        expect(
            within(main).getAllByRole('article')
        ).toHaveLength(
            fixtures.en.content.animals.length
        );
    });

    test('renders every alphabet card', () => {

        renderApp('/en/alphabet');

        const main = screen.getByRole('main');

        expect(
            within(main).getAllByRole('article')
        ).toHaveLength(
            fixtures.en.content.alphabet.length
        );

        fixtures.en.content.alphabet.forEach(item => {

           expect(
    within(main).getByText(item.letter, {
        exact: true,
        selector: '.learning-uppercase'
    })
).toBeVisible();
            if (item.lowercase) {

    expect(
        within(main).getByText(item.lowercase, {
            exact: true,
            selector: '.learning-lowercase'
        })
    ).toBeVisible();

}
        });
    });

    test('handles an unknown language', () => {

        renderApp('/unknown-language');

        expect(
            screen.getByText('Language not available')
        ).toBeInTheDocument();
    });

    test('handles a disabled language', () => {

        renderApp('/fr');

        expect(
            screen.getByText('Language not available')
        ).toBeInTheDocument();
    });

    test('handles an unknown category', () => {

        renderApp('/en/unknown-category');

        expect(
            screen.getByText('Adventure not found')
        ).toBeInTheDocument();
    });

    test('navigates from a language to a category', () => {

        renderApp('/en');

        fireEvent.click(
            screen.getByRole('link', {
                name: 'Start learning Animals'
            })
        );

        expect(
            screen.getByRole('heading', {
                name: 'Animals',
                level: 1
            })
        ).toBeInTheDocument();

        expect(
    screen.getByRole('heading', {
        name: 'Dog',
        level: 2
    })
).toBeVisible();
    });

    test('shows enabled languages as available', () => {

        renderApp('/');

        const main = screen.getByRole('main');

        Object.values(fixtures)
            .filter(language => language.enabled)
            .forEach(language => {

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

    test('shows disabled languages as coming soon', () => {

        renderApp('/');

        const main = screen.getByRole('main');

        const disabledLanguages =
            Object.values(fixtures).filter(
                language => !language.enabled
            );

        expect(
            within(main).getAllByText('Coming soon')
        ).toHaveLength(
            disabledLanguages.length
        );
    });

    test('shows unavailable fairy tales as coming soon', () => {

        renderApp('/en');

        const main = screen.getByRole('main');

        expect(
            within(main).getByText('Fairy Tales')
        ).toBeInTheDocument();

        expect(
            within(main).getByText('Coming soon')
        ).toBeInTheDocument();
    });

    test('handles an unknown nested route', () => {

        renderApp('/en/animals/unknown');

        expect(
            screen.getByText('Language not available')
        ).toBeInTheDocument();
    });

    test('renders every registered language card', () => {

        renderApp('/');

        const main = screen.getByRole('main');

        expect(
            within(main).getAllByRole('article')
        ).toHaveLength(
            Object.keys(fixtures).length
        );
    });

    test('navigates from the homepage to a language', () => {

        renderApp('/');

        const main = screen.getByRole('main');

        fireEvent.click(
            within(main).getByRole('link', {
                name: 'Start learning English'
            })
        );

        expect(
            screen.getByRole('heading', {
                name: 'Learn English',
                level: 1
            })
        ).toBeInTheDocument();
    });

    test('navigates back from a category to its language', () => {

        renderApp('/en/animals');

        fireEvent.click(
            screen.getByRole('link', {
                name: /Back to learning/i
            })
        );

        expect(
            screen.getByRole('heading', {
                name: 'Learn English',
                level: 1
            })
        ).toBeInTheDocument();
    });

    test('renders learning groups from available content', () => {

        renderApp('/en');

        expect(
            screen.getByRole('heading', {
                name: 'Foundations'
            })
        ).toBeInTheDocument();

        expect(
            screen.getByRole('heading', {
                name: 'Nature and Environment'
            })
        ).toBeInTheDocument();
    });

    test('does not render empty learning groups', () => {

        renderApp('/en');

        expect(
            screen.queryByRole('heading', {
                name: 'Food and Drinks'
            })
        ).not.toBeInTheDocument();
    });

    test('supports languages with different writing systems', () => {

        renderApp('/ar');

        expect(
            screen.getByRole('heading', {
                name: 'Learn Arabic',
                level: 1
            })
        ).toBeInTheDocument();

        expect(
            screen.getByRole('link', {
                name: 'Start learning Greetings'
            })
        ).toHaveAttribute(
            'href',
            '/ar/greetings'
        );
    });

});
