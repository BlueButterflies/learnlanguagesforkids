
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
