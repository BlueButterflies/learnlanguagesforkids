
import {
    render,
    screen
} from '@testing-library/react';

import {
    describe,
    test,
    expect,
    vi
} from 'vitest';

import AlphabetCard from './AlphabetCard';
import VocabularyCard from './VocabularyCard';
import PhraseCard from './PhraseCard';

import {
    createUnicodeFixtures
} from '../../test/fixtures/unicodeFixtures';

vi.mock('../Audio/PronunciationCard', () => ({

    default: ({
        children,
        text,
        locale,
        className
    }) => (

        <article
            className={className}
            data-pronunciation={text}
            data-locale={locale}
        >

            {children}

            <button type="button">
                Listen
            </button>

        </article>

    )

}));

const fixtures = createUnicodeFixtures();

const getCardProps = (fixture, item) => ({

    item,
    locale: fixture.locale,
    direction: fixture.direction,
    color: '#DFEAF6',
    hoverEnabled: false

});

describe('Unicode Alphabet Content', () => {

    test.each(fixtures)(
        'renders alphabet content for $locale',
        (fixture) => {

            render(
                <AlphabetCard
                    {...getCardProps(
                        fixture,
                        fixture.alphabet
                    )}
                />
            );

            const letter = screen.getByText(
                fixture.alphabet.letter,
                { exact: true }
            );

            expect(letter).toBeInTheDocument();

            expect(letter).toHaveAttribute(
                'lang',
                fixture.locale
            );

            expect(letter).toHaveAttribute(
                'dir',
                fixture.direction
            );

            expect(letter).toHaveClass(
                'learning-uppercase'
            );

        }
    );

    test.each(
        fixtures.filter(
            fixture => fixture.alphabet.lowercase
        )
    )(
        'renders lowercase content for $locale',
        (fixture) => {

            render(
                <AlphabetCard
                    {...getCardProps(
                        fixture,
                        fixture.alphabet
                    )}
                />
            );

            const lowercase = screen.getByText(
                fixture.alphabet.lowercase,
                { exact: true }
            );

            expect(lowercase).toHaveClass(
                'learning-lowercase'
            );

            expect(lowercase).toHaveAttribute(
                'lang',
                fixture.locale
            );

            expect(lowercase).toHaveAttribute(
                'dir',
                fixture.direction
            );

        }
    );

    test.each(
        fixtures.filter(
            fixture => !fixture.alphabet.lowercase
        )
    )(
        'supports missing lowercase for $locale',
        (fixture) => {

            const { container } = render(
                <AlphabetCard
                    {...getCardProps(
                        fixture,
                        fixture.alphabet
                    )}
                />
            );

            expect(
                container.querySelector(
                    '.learning-lowercase'
                )
            ).not.toBeInTheDocument();

        }
    );

});

describe('Unicode Vocabulary Content', () => {

    test.each(fixtures)(
        'renders vocabulary for $locale',
        (fixture) => {

            render(
                <VocabularyCard
                    {...getCardProps(
                        fixture,
                        fixture.vocabulary
                    )}
                />
            );

            const word = screen.getByRole(
                'heading',
                {
                    name: fixture.vocabulary.word
                }
            );

            expect(word).toHaveAttribute(
                'lang',
                fixture.locale
            );

            expect(word).toHaveAttribute(
                'dir',
                fixture.direction
            );

            expect(word.textContent).toBe(
                fixture.vocabulary.word
            );

        }
    );

});

describe('Unicode Phrase Content', () => {

    test.each(fixtures)(
        'renders phrases for $locale',
        (fixture) => {

            render(
                <PhraseCard
                    {...getCardProps(
                        fixture,
                        fixture.phrase
                    )}
                />
            );

            const phrase = screen.getByRole(
                'heading',
                {
                    name: fixture.phrase.phrase
                }
            );

            expect(phrase).toHaveAttribute(
                'lang',
                fixture.locale
            );

            expect(phrase).toHaveAttribute(
                'dir',
                fixture.direction
            );

            expect(phrase.textContent).toBe(
                fixture.phrase.phrase
            );

        }
    );

});

describe('Unicode Pronunciation Input', () => {

    test.each(fixtures)(
        'preserves pronunciation input for $locale',
        (fixture) => {

            render(
                <VocabularyCard
                    {...getCardProps(
                        fixture,
                        fixture.vocabulary
                    )}
                />
            );

            const card = screen.getByRole('article');

            expect(card).toHaveAttribute(
                'data-pronunciation',
                fixture.vocabulary.word
            );

            expect(card).toHaveAttribute(
                'data-locale',
                fixture.locale
            );

        }
    );

    test('preserves custom pronunciation', () => {

        render(

            <AlphabetCard
                item={{
                    id: 'ba',
                    letter: 'ب',
                    pronunciation: 'باء'
                }}
                locale="ar-SA"
                direction="rtl"
            />

        );

        expect(
            screen.getByRole('article')
        ).toHaveAttribute(
            'data-pronunciation',
            'باء'
        );

    });

});

describe('Unicode Text Preservation', () => {

    test('preserves combining characters', () => {

        const word = 'e\u0301';

        render(

            <VocabularyCard
                item={{
                    id: 'combining-accent',
                    word
                }}
                locale="fr-FR"
                direction="ltr"
            />

        );

        expect(
            screen.getByRole('heading').textContent
        ).toBe(word);

    });

    test('preserves precomposed characters', () => {

        const word = '\u00E9';

        render(

            <VocabularyCard
                item={{
                    id: 'precomposed-accent',
                    word
                }}
                locale="fr-FR"
                direction="ltr"
            />

        );

        expect(
            screen.getByRole('heading').textContent
        ).toBe(word);

    });

    test('preserves Arabic diacritics', () => {

        const phrase = 'السَّلَامُ عَلَيْكُمْ';

        render(

            <PhraseCard
                item={{
                    id: 'greeting',
                    phrase
                }}
                locale="ar-SA"
                direction="rtl"
            />

        );

        expect(
            screen.getByRole('heading').textContent
        ).toBe(phrase);

    });

    test('preserves supplementary Unicode characters', () => {

        const letter = '\u{20000}';

        render(

            <AlphabetCard
                item={{
                    id: 'supplementary-character',
                    letter
                }}
                locale="zh-Hans-CN"
                direction="ltr"
            />

        );

        expect(
            screen.getByText(letter).textContent
        ).toBe(letter);

    });

    test('preserves complex emoji sequences', () => {

        const emoji = '👨‍👩‍👧‍👦';

        render(

            <VocabularyCard
                item={{
                    id: 'family',
                    word: 'Family',
                    icon: emoji
                }}
                locale="en-GB"
                direction="ltr"
            />

        );

        expect(
            screen.getByText(emoji).textContent
        ).toBe(emoji);

    });

});
