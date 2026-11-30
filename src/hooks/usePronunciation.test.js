
import {
    describe,
    test,
    expect,
    vi,
    beforeEach,
    afterEach
} from 'vitest';

import {
    renderHook,
    act,
    cleanup
} from '@testing-library/react';

import { useSpeech } from 'react-text-to-speech';
import usePronunciation from './usePronunciation';

vi.mock('react-text-to-speech', () => ({
    useSpeech: vi.fn()
}));

const start = vi.fn();
const stop = vi.fn();

const englishVoice = {
    name: 'Google UK English Female',
    lang: 'en-GB',
    voiceURI: 'english-female',
    localService: false,
    default: false
};

const germanVoice = {
    name: 'Microsoft Katja',
    lang: 'de-DE',
    voiceURI: 'german-female',
    localService: true,
    default: false
};

const synthesis = {
    getVoices: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    cancel: vi.fn()
};

describe('usePronunciation', () => {

    beforeEach(() => {
        vi.clearAllMocks();

        synthesis.getVoices.mockReturnValue([
            englishVoice,
            germanVoice
        ]);

        vi.stubGlobal('speechSynthesis', synthesis);

        useSpeech.mockReturnValue({
            start,
            stop,
            speechStatus: 'stopped'
        });
    });

    afterEach(() => {
        cleanup();
        vi.unstubAllGlobals();
    });

    test('detects speech synthesis support', () => {
        const { result } = renderHook(
            () => usePronunciation('Dog', 'en-GB')
        );

        expect(result.current.isSupported).toBe(true);
    });

    test('selects the English female voice', () => {
        const { result } = renderHook(
            () => usePronunciation('Dog', 'en-GB')
        );

        expect(result.current.voice).toEqual(englishVoice);
    });

    test('selects the German female voice', () => {
        const { result } = renderHook(
            () => usePronunciation('Hund', 'de-DE')
        );

        expect(result.current.voice).toEqual(germanVoice);
    });

    test('enables pronunciation when a voice exists', () => {
        const { result } = renderHook(
            () => usePronunciation('Dog', 'en-GB')
        );

        expect(result.current.isAvailable).toBe(true);
    });

    test('disables pronunciation for unavailable languages', () => {
        const { result } = renderHook(
            () => usePronunciation('Куче', 'bg-BG')
        );

        expect(result.current.isAvailable).toBe(false);
        expect(result.current.voice).toBeNull();
    });

    test('starts pronunciation when requested', () => {
        const { result } = renderHook(
            () => usePronunciation('Dog', 'en-GB')
        );

        act(() => {
            result.current.speak();
        });

        expect(start).toHaveBeenCalledTimes(1);
    });

    test('does not speak when no voice is available', () => {
        const { result } = renderHook(
            () => usePronunciation('Куче', 'bg-BG')
        );

        act(() => {
            result.current.speak();
        });

        expect(start).not.toHaveBeenCalled();
    });

    test('does not speak empty text', () => {
        const { result } = renderHook(
            () => usePronunciation('', 'en-GB')
        );

        act(() => {
            result.current.speak();
        });

        expect(start).not.toHaveBeenCalled();
    });

    test('configures pronunciation correctly', () => {
        renderHook(
            () => usePronunciation('Dog', 'en-GB')
        );

        expect(useSpeech).toHaveBeenLastCalledWith(
            expect.objectContaining({
                text: 'Dog',
                lang: 'en-GB',
                voiceURI: 'english-female',
                rate: 0.8,
                pitch: 1,
                volume: 1,
                autoPlay: false,
                stableText: true,
                preserveUtteranceQueue: false
            })
        );
    });

    test('reports active speaking state', () => {
        useSpeech.mockReturnValue({
            start,
            stop,
            speechStatus: 'started'
        });

        const { result } = renderHook(
            () => usePronunciation('Dog', 'en-GB')
        );

        expect(result.current.isSpeaking).toBe(true);
    });

    test('reports inactive speaking state', () => {
        const { result } = renderHook(
            () => usePronunciation('Dog', 'en-GB')
        );

        expect(result.current.isSpeaking).toBe(false);
    });

    test('updates voices when voiceschanged fires', () => {
        synthesis.getVoices.mockReturnValue([]);

        const { result } = renderHook(
            () => usePronunciation('Dog', 'en-GB')
        );

        expect(result.current.isAvailable).toBe(false);

        const listener =
            synthesis.addEventListener.mock.calls.find(
                ([event]) => event === 'voiceschanged'
            )[1];

        synthesis.getVoices.mockReturnValue([
            englishVoice
        ]);

        act(() => {
            listener();
        });

        expect(result.current.isAvailable).toBe(true);
    });

    test('removes voice listener when unmounted', () => {
        const { unmount } = renderHook(
            () => usePronunciation('Dog', 'en-GB')
        );

        const listener =
            synthesis.addEventListener.mock.calls.find(
                ([event]) => event === 'voiceschanged'
            )[1];

        unmount();

        expect(
            synthesis.removeEventListener
        ).toHaveBeenCalledWith(
            'voiceschanged',
            listener
        );
    });

});
