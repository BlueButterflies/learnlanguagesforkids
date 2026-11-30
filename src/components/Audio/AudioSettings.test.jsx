
import { describe, test, expect, vi } from 'vitest';

import {
    render,
    screen,
    fireEvent
} from '@testing-library/react';

import AudioSettings from './AudioSettings';

describe('AudioSettings', () => {

    test('renders the audio settings switch', () => {
        render(
            <AudioSettings
                hoverEnabled={true}
            />
        );

        expect(
            screen.getByRole('switch', {
                name: 'Auto pronunciation'
            })
        ).toBeInTheDocument();
    });

    test('shows enabled state', () => {
        render(
            <AudioSettings
                hoverEnabled={true}
            />
        );

        expect(
            screen.getByRole('switch')
        ).toHaveAttribute('aria-checked', 'true');
    });

    test('shows disabled state', () => {
        render(
            <AudioSettings
                hoverEnabled={false}
            />
        );

        expect(
            screen.getByRole('switch')
        ).toHaveAttribute('aria-checked', 'false');
    });

    test('disables automatic pronunciation', () => {
        const onHoverChange = vi.fn();

        render(
            <AudioSettings
                hoverEnabled={true}
                onHoverChange={onHoverChange}
            />
        );

        fireEvent.click(
            screen.getByRole('switch')
        );

        expect(onHoverChange).toHaveBeenCalledWith(false);
    });

    test('enables automatic pronunciation', () => {
        const onHoverChange = vi.fn();

        render(
            <AudioSettings
                hoverEnabled={false}
                onHoverChange={onHoverChange}
            />
        );

        fireEvent.click(
            screen.getByRole('switch')
        );

        expect(onHoverChange).toHaveBeenCalledWith(true);
    });

    test('shows hover instructions when enabled', () => {
        render(
            <AudioSettings
                hoverEnabled={true}
            />
        );

        expect(
            screen.getByText('Hover over a card to listen')
        ).toBeInTheDocument();
    });

    test('shows manual instructions when disabled', () => {
        render(
            <AudioSettings
                hoverEnabled={false}
            />
        );

        expect(
            screen.getByText(
                'Use the Listen button to hear a word'
            )
        ).toBeInTheDocument();
    });

});
