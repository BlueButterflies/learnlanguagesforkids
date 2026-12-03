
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
    beforeEach,
    afterEach,
    vi
} from 'vitest';

import CategoryLearningContent from './CategoryLearningContent';

import {
    createLearningFixtures
} from '../../test/fixtures/learningFixtures';

vi.mock('react-text-to-speech', () => ({
    useSpeech: () => ({
        start: vi.fn(),
        stop: vi.fn(),
        pause: vi.fn(),
        speechStatus: 'stopped'
    })
})); 

let fixtures;
let cancelSpeech;

const renderCategory = (
    categoryId = 'animals',
    overrides = {}
) => {

    const props = {
        language: fixtures.language,
        category: fixtures.categories[categoryId],
        items: fixtures.content[categoryId],
        ...overrides
    };

    return render(
        <MemoryRouter>
            <CategoryLearningContent {...props} />
        </MemoryRouter>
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

beforeEach(() => {

    localStorage.clear();

    fixtures = createLearningFixtures();

    cancelSpeech = vi.fn();

    vi.stubGlobal('speechSynthesis', {
        cancel: cancelSpeech,
        getVoices: vi.fn(() => []),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn()
    });

});

afterEach(() => {
    vi.unstubAllGlobals();
    localStorage.clear();
});

describe('Category Learning Content - Rendering', () => {

    test('renders the category heading', () => {

        renderCategory();

        expect(
            screen.getByRole('heading', {
                level: 1,
                name: 'Animals'
            })
        ).toBeInTheDocument();

    });

    test('renders the category description', () => {

        renderCategory();

        expect(
            screen.getByText('Discover new words!')
        ).toBeInTheDocument();

    });

    test('provides a link back to the language', () => {

        renderCategory();

        expect(
            screen.getByRole('link', {
                name: /Back to learning/i
            })
        ).toHaveAttribute('href', '/en');

    });

    test('renders alphabet cards', () => {

        renderCategory('alphabet');

       
for (const item of fixtures.content.alphabet) {

    expect(
        screen.getByText(item.letter, {
            exact: true,
            selector: '.learning-uppercase'
        })
    ).toBeVisible();

    expect(
        screen.getByText(item.lowercase, {
            exact: true,
            selector: '.learning-lowercase'
        })
    ).toBeVisible();

}


    });

    test('renders the alphabet description', () => {

        renderCategory('alphabet');

        expect(
            screen.getByText(
                'Discover letters and have fun learning!'
            )
        ).toBeInTheDocument();

    });

    test('renders vocabulary cards', () => {

        renderCategory('animals');

        expect(
            screen.getByRole('heading', {
                name: 'Dog'
            })
        ).toBeInTheDocument();

    });

    test('renders phrase cards', () => {

        renderCategory('greetings');

        expect(
            screen.getByRole('heading', {
                name: 'Hello!'
            })
        ).toBeInTheDocument();

        expect(
            screen.getByRole('heading', {
                name: 'Good morning!'
            })
        ).toBeInTheDocument();

    });

    test('renders the phrase description', () => {

        renderCategory('greetings');

        expect(
            screen.getByText(
                'Discover useful phrases and expressions!'
            )
        ).toBeInTheDocument();

    });

    test('provides a pronunciation button for phrases', () => {

        renderCategory('greetings');

        expect(
            screen.getByRole('button', {
                name: 'Listen to Hello!'
            })
        ).toBeInTheDocument();

    });

    test('sets the language of the learning content', () => {

    renderCategory();

    expect(
        screen.getByRole('heading', {
            name: 'Dog'
        })
    ).toHaveAttribute('lang', 'en-GB');

});

});

describe('Category Learning Content - Levels', () => {

    test('hides the selector for a single level', () => {

        renderCategory('alphabet');

        expect(
            screen.queryByRole('region', {
                name: 'Choose your level'
            })
        ).not.toBeInTheDocument();

    });

    test('shows the selector for multiple levels', () => {

        renderCategory('animals');

        expect(
            screen.getByRole('region', {
                name: 'Choose your level'
            })
        ).toBeInTheDocument();

    });

    test('selects the first available level by default', () => {

        renderCategory();

        expect(
            getLevelButton('Beginner')
        ).toHaveAttribute('aria-pressed', 'true');

    });

    test('treats missing levels as level one', () => {

        renderCategory();

        expect(
            screen.getByRole('heading', {
                name: 'Dog'
            })
        ).toBeInTheDocument();

    });

    test('initially renders only first-level items', () => {

        renderCategory();

        for (const word of ['Dog', 'Cat', 'Rabbit']) {

            expect(
                screen.getByRole('heading', {
                    name: word
                })
            ).toBeInTheDocument();

        }

        for (const word of [
            'Elephant',
            'Butterfly',
            'Chameleon'
        ]) {

            expect(
                screen.queryByRole('heading', {
                    name: word
                })
            ).not.toBeInTheDocument();

        }

    });

    test('filters content when changing levels', () => {

        renderCategory();

        fireEvent.click(
            getLevelButton('Explorer')
        );

        expect(
            screen.getByRole('heading', {
                name: 'Elephant'
            })
        ).toBeInTheDocument();

        expect(
            screen.getByRole('heading', {
                name: 'Butterfly'
            })
        ).toBeInTheDocument();

        expect(
            screen.queryByRole('heading', {
                name: 'Dog'
            })
        ).not.toBeInTheDocument();

    });

    test('updates the selected level', () => {

        renderCategory();

        fireEvent.click(
            getLevelButton('Explorer')
        );

        expect(
            getLevelButton('Explorer')
        ).toHaveAttribute('aria-pressed', 'true');

        expect(
            getLevelButton('Beginner')
        ).toHaveAttribute('aria-pressed', 'false');

    });

    test('allows direct access to higher levels', () => {

        renderCategory();

        fireEvent.click(
            getLevelButton('Adventurer')
        );

        expect(
            screen.getByRole('heading', {
                name: 'Chameleon'
            })
        ).toBeInTheDocument();

    });

    test('allows returning to a previous level', () => {

        renderCategory();

        fireEvent.click(
            getLevelButton('Adventurer')
        );

        fireEvent.click(
            getLevelButton('Beginner')
        );

        expect(
            screen.getByRole('heading', {
                name: 'Dog'
            })
        ).toBeInTheDocument();

        expect(
            screen.queryByRole('heading', {
                name: 'Chameleon'
            })
        ).not.toBeInTheDocument();

    });

    test('does not display empty levels', () => {

        renderCategory('animals');

        expect(
            screen.queryByRole('button', {
                name: /Discoverer/i
            })
        ).not.toBeInTheDocument();

        expect(
            screen.queryByRole('button', {
                name: /Expert/i
            })
        ).not.toBeInTheDocument();

    });

    test('supports non-consecutive levels', () => {

        renderCategory('greetings');

        expect(
            getLevelButton('Discoverer')
        ).toBeInTheDocument();

        expect(
            screen.queryByRole('button', {
                name: /Adventurer/i
            })
        ).not.toBeInTheDocument();

        fireEvent.click(
            getLevelButton('Discoverer')
        );

        expect(
            screen.getByRole('heading', {
                name: 'Nice to meet you!'
            })
        ).toBeInTheDocument();

    });

    test('supports categories starting above level one', () => {

        renderCategory('animals', {
            items: [
                {
                    id: 'elephant',
                    word: 'Elephant',
                    level: 2
                },
                {
                    id: 'chameleon',
                    word: 'Chameleon',
                    level: 3
                }
            ]
        });

        expect(
            getLevelButton('Explorer')
        ).toHaveAttribute('aria-pressed', 'true');

        expect(
            screen.getByRole('heading', {
                name: 'Elephant'
            })
        ).toBeInTheDocument();

    });

    test('supports a single higher level', () => {

        renderCategory('animals', {
            items: [
                {
                    id: 'chameleon',
                    word: 'Chameleon',
                    level: 3
                }
            ]
        });

        expect(
            screen.queryByRole('region', {
                name: 'Choose your level'
            })
        ).not.toBeInTheDocument();

        expect(
            screen.getByRole('heading', {
                name: 'Chameleon'
            })
        ).toBeInTheDocument();

    });

});

describe('Category Learning Content - Audio', () => {

    test('renders the audio preferences switch', () => {

        renderCategory();

        expect(
            screen.getByRole('switch', {
                name: 'Auto pronunciation'
            })
        ).toBeInTheDocument();

    });

    test('allows disabling automatic pronunciation', () => {

        renderCategory();

        const audioSwitch = screen.getByRole('switch', {
            name: 'Auto pronunciation'
        });

        fireEvent.click(audioSwitch);

        expect(audioSwitch).toHaveAttribute(
            'aria-checked',
            'false'
        );

    });

    test('preserves audio preferences when changing levels', () => {

        renderCategory();

        fireEvent.click(
            screen.getByRole('switch', {
                name: 'Auto pronunciation'
            })
        );

        fireEvent.click(
            getLevelButton('Explorer')
        );

        expect(
            screen.getByRole('switch', {
                name: 'Auto pronunciation'
            })
        ).toHaveAttribute('aria-checked', 'false');

    });

    test('cancels speech when changing levels', () => {

        renderCategory();

        cancelSpeech.mockClear();

        fireEvent.click(
            getLevelButton('Explorer')
        );

        expect(cancelSpeech).toHaveBeenCalled();

    });

    test('does not cancel speech when selecting the current level', () => {

        renderCategory();

        cancelSpeech.mockClear();

        fireEvent.click(
            getLevelButton('Beginner')
        );

        expect(cancelSpeech).not.toHaveBeenCalled();

    });

});

describe('Category Learning Content - Invalid Content', () => {

    test('handles empty learning content', () => {

        renderCategory('animals', {
            items: []
        });

        expect(
            screen.getByRole('heading', {
                name: 'Adventure not found'
            })
        ).toBeInTheDocument();

    });

    test('handles unsupported category types', () => {

        renderCategory('animals', {
            category: {
                ...fixtures.categories.animals,
                type: 'unsupported'
            }
        });

        expect(
            screen.getByRole('heading', {
                name: 'Adventure not found'
            })
        ).toBeInTheDocument();

    });

    test('rejects inherited object properties as category types', () => {

        renderCategory('animals', {
            category: {
                ...fixtures.categories.animals,
                type: 'constructor'
            }
        });

        expect(
            screen.getByRole('heading', {
                name: 'Adventure not found'
            })
        ).toBeInTheDocument();

    });

});
