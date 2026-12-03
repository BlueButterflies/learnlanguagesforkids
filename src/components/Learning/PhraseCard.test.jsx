
import {
    describe,
    test,
    expect,
    vi
} from 'vitest';

import {
    render,
    screen
} from '@testing-library/react';

import PhraseCard from './PhraseCard';

vi.mock('../Audio/PronunciationCard', () => ({
    default: ({
        text,
        locale,
        color,
        className,
        hoverEnabled,
        children
    }) => (
        <article
            className={className}
            style={{ backgroundColor: color }}
            data-text={text}
            data-locale={locale}
            data-hover-enabled={String(hoverEnabled)}
        >
            {children}
        </article>
    )
}));

const sampleItem = {
    id: 'good-morning',
    phrase: 'Good morning!',
    icon: '☀️',
    level: 1
};

const renderCard = (props = {}) => {

    return render(
        <PhraseCard
            item={sampleItem}
            color="#DFEAF6"
            locale="en-GB"
            hoverEnabled={true}
            {...props}
        />
    );
};

describe('PhraseCard', () => {

    test('renders the phrase', () => {

        renderCard();

        expect(
            screen.getByRole('heading', {
                name: 'Good morning!',
                level: 2
            })
        ).toBeInTheDocument();
    });

    test('renders the optional icon', () => {

        renderCard();

        expect(screen.getByText('☀️'))
            .toBeInTheDocument();
    });

    test('hides decorative icons from assistive technology', () => {

        renderCard();

        expect(screen.getByText('☀️'))
            .toHaveAttribute('aria-hidden', 'true');
    });

    test('supports phrases without an icon', () => {

        renderCard({
            item: {
                id: 'hello',
                phrase: 'Hello!'
            }
        });

        expect(screen.getByText('Hello!'))
            .toBeInTheDocument();

        expect(screen.queryByText('☀️'))
            .not.toBeInTheDocument();
    });

    test('passes the phrase to the pronunciation component', () => {

        renderCard();

        expect(screen.getByRole('article'))
            .toHaveAttribute(
                'data-text',
                'Good morning!'
            );
    });

    test('supports custom pronunciation text', () => {

        renderCard({
            item: {
                id: 'greeting',
                phrase: 'Hi!',
                pronunciation: 'Hello!'
            }
        });

        expect(screen.getByRole('article'))
            .toHaveAttribute('data-text', 'Hello!');

        expect(screen.getByText('Hi!'))
            .toBeInTheDocument();
    });

    test('passes the configured locale', () => {

        renderCard({ locale: 'it-IT' });

        expect(screen.getByRole('article'))
            .toHaveAttribute('data-locale', 'it-IT');
    });

    test('passes the configured background color', () => {

        renderCard({ color: '#E3EDDF' });

        expect(screen.getByRole('article'))
            .toHaveStyle({
                backgroundColor: '#E3EDDF'
            });
    });

    test('applies the phrase card CSS class', () => {

        renderCard();

        expect(screen.getByRole('article'))
            .toHaveClass('learning-phrase-card');
    });

    test('supports automatic pronunciation', () => {

        renderCard({ hoverEnabled: true });

        expect(screen.getByRole('article'))
            .toHaveAttribute(
                'data-hover-enabled',
                'true'
            );
    });

    test('supports disabled automatic pronunciation', () => {

        renderCard({ hoverEnabled: false });

        expect(screen.getByRole('article'))
            .toHaveAttribute(
                'data-hover-enabled',
                'false'
            );
    });

    test('enables automatic pronunciation by default', () => {

        renderCard({ hoverEnabled: undefined });

        expect(screen.getByRole('article'))
            .toHaveAttribute(
                'data-hover-enabled',
                'true'
            );
    });

    test.each([
        ['bg-BG', 'Добро утро!'],
        ['it-IT', 'Buongiorno!'],
        ['de-DE', 'Guten Morgen!'],
        ['ja-JP', 'おはようございます！'],
        ['ar-SA', 'صباح الخير!']
    ])('supports Unicode content for %s', (locale, phrase) => {

        renderCard({
            locale,
            item: {
                id: 'good-morning',
                phrase
            }
        });

        expect(screen.getByText(phrase))
            .toBeInTheDocument();

        expect(screen.getByRole('article'))
            .toHaveAttribute('data-text', phrase);

        expect(screen.getByRole('article'))
            .toHaveAttribute('data-locale', locale);
    });

    test('supports longer phrases', () => {

        const phrase =
            'Could you please help me find my school bag?';

        renderCard({
            item: {
                id: 'help',
                phrase
            }
        });

        expect(screen.getByText(phrase))
            .toBeInTheDocument();
    });

});
