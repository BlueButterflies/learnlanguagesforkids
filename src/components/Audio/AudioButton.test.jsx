
import { describe, test, expect, vi } from 'vitest';

import {
    render,
    screen,
    fireEvent
} from '@testing-library/react';

import AudioButton from './AudioButton';

describe('AudioButton', () => {

    test('renders Listen button', () => {
        render(
            <AudioButton text="Dog" />
        );

        expect(
            screen.getByRole('button', {
                name: 'Listen to Dog'
            })
        ).toBeInTheDocument();
    });

    test('calls onPlay when clicked', () => {
        const onPlay = vi.fn();

        render(
            <AudioButton
                text="Dog"
                onPlay={onPlay}
            />
        );

        fireEvent.click(
            screen.getByRole('button')
        );

        expect(onPlay).toHaveBeenCalledTimes(1);
    });

    test('is disabled when audio is unavailable', () => {
        render(
            <AudioButton
                text="Dog"
                disabled={true}
            />
        );

        expect(
            screen.getByRole('button')
        ).toBeDisabled();
    });

    test('does not play when disabled', () => {
        const onPlay = vi.fn();

        render(
            <AudioButton
                text="Dog"
                onPlay={onPlay}
                disabled={true}
            />
        );

        fireEvent.click(
            screen.getByRole('button')
        );

        expect(onPlay).not.toHaveBeenCalled();
    });

    test('shows speaking state', () => {
        render(
            <AudioButton
                text="Dog"
                isSpeaking={true}
            />
        );

        expect(
            screen.getByRole('button')
        ).toHaveClass('is-speaking');
    });

    test('does not show speaking state when idle', () => {
        render(
            <AudioButton
                text="Dog"
                isSpeaking={false}
            />
        );

        expect(
            screen.getByRole('button')
        ).not.toHaveClass('is-speaking');
    });

});

describe('AudioButton - Multilingual Accessibility', () => {

    const languageFixtures = [
        {
            text: 'Dog',
            locale: 'en-GB',
            direction: 'ltr'
        },
        {
            text: 'Куче',
            locale: 'bg-BG',
            direction: 'ltr'
        },
        {
            text: 'Cane',
            locale: 'it-IT',
            direction: 'ltr'
        },
        {
            text: 'Hund',
            locale: 'de-DE',
            direction: 'ltr'
        },
        {
            text: 'كلب',
            locale: 'ar-SA',
            direction: 'rtl'
        },
        {
            text: 'כלב',
            locale: 'he-IL',
            direction: 'rtl'
        },
        {
            text: '犬',
            locale: 'ja-JP',
            direction: 'ltr'
        },
        {
            text: 'कुत्ता',
            locale: 'hi-IN',
            direction: 'ltr'
        }
    ];

    const getLabelElements = (button) => {
        return button
            .getAttribute('aria-labelledby')
            .split(/\s+/)
            .map(id => document.getElementById(id));
    };

    test.each(languageFixtures)(
        'supports accessible names in $locale',
        ({ text, locale, direction }) => {

            render(
                <AudioButton
                    text={text}
                    locale={locale}
                    direction={direction}
                />
            );

            const button = screen.getByRole('button', {
                name: `Listen to ${text}`
            });

            expect(button).toBeInTheDocument();

            const labels = getLabelElements(button);
            const learningText = labels[2];

            expect(learningText).toHaveTextContent(text);
            expect(learningText).toHaveAttribute('lang', locale);
            expect(learningText).toHaveAttribute('dir', direction);
        }
    );

    test('preserves the English interface language', () => {

        render(
            <AudioButton
                text="كلب"
                locale="ar-SA"
                direction="rtl"
            />
        );

        const button = screen.getByRole('button');
        const [label, prefix] = getLabelElements(button);

        expect(label).toHaveTextContent('Listen');
        expect(label).toHaveAttribute('lang', 'en');
        expect(label).toHaveAttribute('dir', 'ltr');
        expect(label).toBeVisible();

        expect(prefix).toHaveTextContent('to');
        expect(prefix).toHaveAttribute('lang', 'en');
        expect(prefix).toHaveAttribute('dir', 'ltr');
    });

    test('generates unique accessibility IDs', () => {

        render(
            <>
                <AudioButton text="Dog" locale="en-GB" />
                <AudioButton text="Cat" locale="en-GB" />
                <AudioButton text="Dog" locale="en-GB" />
            </>
        );

        const buttons = screen.getAllByRole('button');

        const ids = buttons.flatMap(button =>
            button
                .getAttribute('aria-labelledby')
                .split(/\s+/)
        );

        expect(ids).toHaveLength(9);
        expect(new Set(ids).size).toBe(ids.length);

        for (const id of ids) {
            expect(
                document.getElementById(id)
            ).toBeInTheDocument();
        }
    });

    test('keeps additional accessible text visually hidden', () => {

        render(
            <AudioButton
                text="Dog"
                locale="en-GB"
            />
        );

        const button = screen.getByRole('button', {
            name: 'Listen to Dog'
        });

        const [label, prefix, learningText] =
            getLabelElements(button);

        expect(label).toBeVisible();

        expect(prefix).toHaveAttribute('hidden');
        expect(prefix).not.toBeVisible();

        expect(learningText).toHaveAttribute('hidden');
        expect(learningText).not.toBeVisible();

        expect(button).toHaveAccessibleName('Listen to Dog');
    });

    test('hides the decorative speaker icon from assistive technology', () => {

        render(
            <AudioButton text="Dog" />
        );

        const button = screen.getByRole('button');
        const icon = button.querySelector('svg');

        expect(icon).toBeInTheDocument();
        expect(icon).toHaveAttribute('aria-hidden', 'true');
        expect(icon).toHaveAttribute('focusable', 'false');
    });

});
