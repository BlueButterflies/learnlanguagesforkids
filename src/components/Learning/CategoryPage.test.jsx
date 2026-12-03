
import {
    render,
    screen,
    fireEvent,
    within,
    cleanup
} from '@testing-library/react';

import {
    MemoryRouter,
    Routes,
    Route,
    Link
} from 'react-router-dom';

import {
    describe,
    test,
    expect,
    beforeEach,
    afterEach,
    vi
} from 'vitest';

import CategoryPage from './CategoryPage';
import AudioRouteCleanup from '../Audio/AudioRouteCleanup';

vi.mock('react-text-to-speech', () => ({
    useSpeech: () => ({
        start: vi.fn(),
        stop: vi.fn(),
        pause: vi.fn(),
        speechStatus: 'stopped'
    })
}));

vi.mock('../Data/languages', async () => {

    const { createLanguageRegistry } = await import(
        '../Data/languages/createLanguageRegistry'
    );

    const { createCategoryRoutingFixtures } = await import(
        '../../test/fixtures/categoryRoutingFixtures'
    );

    const registry = createCategoryRoutingFixtures();

    return {
        default: registry,
        ...createLanguageRegistry(registry)
    };

});

let cancelSpeech;

const renderPage = (
    initialPath = '/en/animals'
) => {

    return render(

        <MemoryRouter initialEntries={[initialPath]}>

            <AudioRouteCleanup />

            <nav aria-label="Test navigation">

                <Link to="/en/animals">
                    English Animals
                </Link>

                <Link to="/en/alphabet">
                    English Alphabet
                </Link>

                <Link to="/en/greetings">
                    English Greetings
                </Link>

                <Link to="/fr/animals">
                    French Animals
                </Link>

                <Link to="/it/animals">
                    Italian Animals
                </Link>

                <Link to="/en/unknown">
                    Unknown Category
                </Link>

                <Link to="/unknown/animals">
                    Unknown Language
                </Link>

            </nav>

            <Routes>

                <Route
                    path="/:language/:category"
                    element={<CategoryPage />}
                />

            </Routes>

        </MemoryRouter>

    );

};

const navigateTo = (name) => {

    fireEvent.click(
        within(
            screen.getByRole('navigation', {
                name: 'Test navigation'
            })
        ).getByRole('link', { name })
    );

};

const getLevelButton = (title) =>

    within(
        screen.getByRole('region', {
            name: 'Choose your level'
        })
    ).getByRole('button', {
        name: new RegExp(title, 'i')
    });

const getAudioSwitch = () =>

    screen.getByRole('switch', {
        name: 'Auto pronunciation'
    });

beforeEach(() => {

    localStorage.clear();

    cancelSpeech = vi.fn();

    vi.stubGlobal('speechSynthesis', {
        cancel: cancelSpeech,
        getVoices: vi.fn(() => []),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn()
    });

});

afterEach(() => {

    cleanup();
    vi.unstubAllGlobals();
    localStorage.clear();

});

describe('Category Routing - Navigation', () => {

    test('renders the requested category', () => {

        renderPage('/en/animals');

        expect(
            screen.getByRole('heading', {
                level: 1,
                name: 'Animals'
            })
        ).toBeInTheDocument();

    });

    test('navigates between categories', () => {

        renderPage();

        navigateTo('English Alphabet');

        expect(
            screen.getByRole('heading', {
                level: 1,
                name: 'Alphabet'
            })
        ).toBeInTheDocument();

    });

    test('navigates to phrase categories', () => {

        renderPage();

        navigateTo('English Greetings');

        expect(
            screen.getByRole('heading', {
                name: 'Hello!'
            })
        ).toBeInTheDocument();

    });

    test('navigates between languages', () => {

        renderPage();

        navigateTo('French Animals');

        expect(
            screen.getByRole('heading', {
                name: 'Chien'
            })
        ).toBeInTheDocument();

        expect(
            screen.queryByRole('heading', {
                name: 'Dog'
            })
        ).not.toBeInTheDocument();

    });

   test('updates the learning content locale', () => {

    renderPage();

    navigateTo('French Animals');

    expect(
        screen.getByRole('heading', {
            name: 'Chien'
        })
    ).toHaveAttribute('lang', 'fr-FR');

});

});

describe('Category Routing - Level State', () => {

    test('resets the level when changing categories', () => {

        renderPage();

        fireEvent.click(
            getLevelButton('Explorer')
        );

        navigateTo('English Greetings');

        expect(
            getLevelButton('Beginner')
        ).toHaveAttribute('aria-pressed', 'true');

        expect(
            screen.getByRole('heading', {
                name: 'Hello!'
            })
        ).toBeInTheDocument();

    });

    test('resets the level when changing languages', () => {

        renderPage();

        fireEvent.click(
            getLevelButton('Explorer')
        );

        navigateTo('French Animals');

        expect(
            getLevelButton('Beginner')
        ).toHaveAttribute('aria-pressed', 'true');

        expect(
            screen.getByRole('heading', {
                name: 'Chien'
            })
        ).toBeInTheDocument();

        expect(
            screen.queryByRole('heading', {
                name: 'Papillon'
            })
        ).not.toBeInTheDocument();

    });

    test('resets the level when returning to a category', () => {

        renderPage();

        fireEvent.click(
            getLevelButton('Adventurer')
        );

        navigateTo('English Alphabet');
        navigateTo('English Animals');

        expect(
            getLevelButton('Beginner')
        ).toHaveAttribute('aria-pressed', 'true');

    });

    test('hides the selector after entering a single-level category', () => {

        renderPage();

        navigateTo('English Alphabet');

        expect(
            screen.queryByRole('region', {
                name: 'Choose your level'
            })
        ).not.toBeInTheDocument();

    });

});

describe('Category Routing - Audio Lifecycle', () => {

    test('preserves audio preferences between categories', () => {

        renderPage();

        fireEvent.click(getAudioSwitch());

        navigateTo('English Greetings');

        expect(
            getAudioSwitch()
        ).toHaveAttribute('aria-checked', 'false');

    });

    test('preserves audio preferences between languages', () => {

        renderPage();

        fireEvent.click(getAudioSwitch());

        navigateTo('French Animals');

        expect(
            getAudioSwitch()
        ).toHaveAttribute('aria-checked', 'false');

    });

    test('restores audio preferences after remounting', () => {

        const { unmount } = renderPage();

        fireEvent.click(getAudioSwitch());

        unmount();

        renderPage('/en/greetings');

        expect(
            getAudioSwitch()
        ).toHaveAttribute('aria-checked', 'false');

    });

    test('cancels speech when changing categories', () => {

        renderPage();

        cancelSpeech.mockClear();

        navigateTo('English Greetings');

        expect(
            cancelSpeech
        ).toHaveBeenCalled();

    });

    test('cancels speech when changing languages', () => {

        renderPage();

        cancelSpeech.mockClear();

        navigateTo('French Animals');

        expect(
            cancelSpeech
        ).toHaveBeenCalled();

    });

    test('cancels speech when leaving valid content', () => {

        renderPage();

        cancelSpeech.mockClear();

        navigateTo('Unknown Category');

        expect(
            cancelSpeech
        ).toHaveBeenCalled();

    });

});

describe('Category Routing - Invalid Routes', () => {

    test('handles unknown languages', () => {

        renderPage('/unknown/animals');

        expect(
            screen.getByRole('heading', {
                name: 'Language not available'
            })
        ).toBeInTheDocument();

    });

    test('handles disabled languages', () => {

        renderPage('/it/animals');

        expect(
            screen.getByRole('heading', {
                name: 'Language not available'
            })
        ).toBeInTheDocument();

    });

    test('handles unknown categories', () => {

        renderPage('/en/unknown');

        expect(
            screen.getByRole('heading', {
                name: 'Adventure not found'
            })
        ).toBeInTheDocument();

    });

    test('recovers when navigating from an invalid route', () => {

        renderPage('/en/unknown');

        navigateTo('English Animals');

        expect(
            screen.getByRole('heading', {
                name: 'Dog'
            })
        ).toBeInTheDocument();

    });

});
