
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
    act,
    cleanup
} from '@testing-library/react';

import PronunciationCard from './PronunciationCard';
import usePronunciation from '../../hooks/usePronunciation';

vi.mock('../../hooks/usePronunciation', () => ({
    default: vi.fn()
}));

const speak = vi.fn();

const renderCard = (props = {}) => {
    return render(
        <PronunciationCard
            text="Dog"
            locale="en-GB"
            color="#DFEAF6"
            {...props}
        >
            <h2>Dog</h2>
        </PronunciationCard>
    );
};

const pointerEnter = (element, pointerType = 'mouse') => {
    const event = new MouseEvent('pointerover', {
        bubbles: true
    });

    Object.defineProperty(event, 'pointerType', {
        value: pointerType
    });

    fireEvent(element, event);
};

const advanceTime = (milliseconds) => {
    act(() => {
        vi.advanceTimersByTime(milliseconds);
    });
};

describe('PronunciationCard', () => {

    beforeEach(() => {
        vi.useFakeTimers();
        vi.clearAllMocks();

        usePronunciation.mockReturnValue({
            speak,
            isSpeaking: false,
            isAvailable: true
        });
    });

    afterEach(() => {
        cleanup();
        vi.clearAllTimers();
        vi.useRealTimers();
    });

    test('renders learning content', () => {
        renderCard();

        expect(
            screen.getByRole('heading', {
                name: 'Dog'
            })
        ).toBeInTheDocument();
    });

    test('plays pronunciation when Listen is clicked', () => {
        renderCard();

        fireEvent.click(
            screen.getByRole('button', {
                name: 'Listen to Dog'
            })
        );

        expect(speak).toHaveBeenCalledTimes(1);
    });

    test('waits 250ms before automatic pronunciation', () => {
        renderCard();

        pointerEnter(
            screen.getByRole('article')
        );

        advanceTime(249);

        expect(speak).not.toHaveBeenCalled();

        advanceTime(1);

        expect(speak).toHaveBeenCalledTimes(1);
    });

    test('cancels hover when pointer leaves early', () => {
        renderCard();

        const card = screen.getByRole('article');

        pointerEnter(card);

        advanceTime(100);

        fireEvent.pointerOut(card);

        advanceTime(300);

        expect(speak).not.toHaveBeenCalled();
    });

    test('does not autoplay when hover is disabled', () => {
        renderCard({
            hoverEnabled: false
        });

        pointerEnter(
            screen.getByRole('article')
        );

        advanceTime(300);

        expect(speak).not.toHaveBeenCalled();
    });

    test('Listen works when hover is disabled', () => {
        renderCard({
            hoverEnabled: false
        });

        fireEvent.click(
            screen.getByRole('button')
        );

        expect(speak).toHaveBeenCalledTimes(1);
    });

    test('does not autoplay on touchscreen', () => {
        renderCard();

        pointerEnter(
            screen.getByRole('article'),
            'touch'
        );

        advanceTime(300);

        expect(speak).not.toHaveBeenCalled();
    });

    test('disables Listen when audio is unavailable', () => {
        usePronunciation.mockReturnValue({
            speak,
            isSpeaking: false,
            isAvailable: false
        });

        renderCard();

        expect(
            screen.getByRole('button')
        ).toBeDisabled();
    });

    test('cancels pending hover when Listen is clicked', () => {
        renderCard();

        pointerEnter(
            screen.getByRole('article')
        );

        advanceTime(100);

        fireEvent.click(
            screen.getByRole('button')
        );

        advanceTime(300);

        expect(speak).toHaveBeenCalledTimes(1);
    });

    test('clears pending hover when card unmounts', () => {
        const { unmount } = renderCard();

        pointerEnter(
            screen.getByRole('article')
        );

        unmount();

        advanceTime(300);

        expect(speak).not.toHaveBeenCalled();
    });

    test('shows active speaking state', () => {
        usePronunciation.mockReturnValue({
            speak,
            isSpeaking: true,
            isAvailable: true
        });

        renderCard();

        expect(
            screen.getByRole('button')
        ).toHaveClass('is-speaking');
    });


test('uses display text instead of pronunciation text in the accessible name', () => {

    renderCard({
        text: 'باء',
        displayText: 'ب',
        locale: 'ar-SA',
        direction: 'rtl'
    });

    expect(
        screen.getByRole('button', {
            name: 'Listen to ب'
        })
    ).toBeInTheDocument();

    expect(
        screen.queryByRole('button', {
            name: 'Listen to باء'
        })
    ).not.toBeInTheDocument();

    expect(usePronunciation).toHaveBeenCalledWith(
        'باء',
        'ar-SA'
    );
});

test('propagates language and direction to the accessible label', () => {

    renderCard({
        text: 'كلب',
        displayText: 'كلب',
        locale: 'ar-SA',
        direction: 'rtl'
    });

    const button = screen.getByRole('button', {
        name: 'Listen to كلب'
    });

    const ids = button
        .getAttribute('aria-labelledby')
        .split(/\s+/);

    const learningText = document.getElementById(ids[2]);

    expect(learningText).toHaveTextContent('كلب');
    expect(learningText).toHaveAttribute('lang', 'ar-SA');
    expect(learningText).toHaveAttribute('dir', 'rtl');
});

test('preserves backward compatibility without displayText', () => {

    renderCard({
        text: 'Dog',
        locale: 'en-GB'
    });

    expect(
        screen.getByRole('button', {
            name: 'Listen to Dog'
        })
    ).toBeInTheDocument();

    expect(usePronunciation).toHaveBeenCalledWith(
        'Dog',
        'en-GB'
    );
});

test('preserves pronunciation playback with a custom display text', () => {

    renderCard({
        text: 'باء',
        displayText: 'ب',
        locale: 'ar-SA',
        direction: 'rtl'
    });

    fireEvent.click(
        screen.getByRole('button', {
            name: 'Listen to ب'
        })
    );

    expect(speak).toHaveBeenCalledTimes(1);

    expect(usePronunciation).toHaveBeenCalledWith(
        'باء',
        'ar-SA'
    );
});


});
