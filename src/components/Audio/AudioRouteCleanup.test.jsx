
import {
    describe,
    test,
    expect,
    vi,
    beforeEach,
    afterEach
} from 'vitest';

import {
    render,
    screen,
    fireEvent,
    cleanup
} from '@testing-library/react';

import {
    MemoryRouter,
    Link
} from 'react-router-dom';

import AudioRouteCleanup from './AudioRouteCleanup';

const cancel = vi.fn();

describe('AudioRouteCleanup', () => {

    beforeEach(() => {
        vi.clearAllMocks();

        vi.stubGlobal('speechSynthesis', {
            cancel
        });
    });

    afterEach(() => {
        cleanup();
        vi.unstubAllGlobals();
    });

    test('does not cancel audio on initial render', () => {
        render(
            <MemoryRouter>
                <AudioRouteCleanup />
            </MemoryRouter>
        );

        expect(cancel).not.toHaveBeenCalled();
    });

    test('cancels audio when changing page', () => {
        render(
            <MemoryRouter initialEntries={['/en/alphabet']}>
                <AudioRouteCleanup />

                <Link to="/en/animals">
                    Animals
                </Link>
            </MemoryRouter>
        );

        fireEvent.click(
            screen.getByRole('link', {
                name: 'Animals'
            })
        );

        expect(cancel).toHaveBeenCalledTimes(1);
    });

    test('cancels audio when unmounted', () => {
        const { unmount } = render(
            <MemoryRouter>
                <AudioRouteCleanup />
            </MemoryRouter>
        );

        unmount();

        expect(cancel).toHaveBeenCalledTimes(1);
    });

});
