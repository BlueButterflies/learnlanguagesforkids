
import { describe, test, expect, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';

import useAudioPreferences from './useAudioPreferences';

const STORAGE_KEY =
    'learnlanguagesforkids.audioPreferences';

describe('Audio preferences', () => {

    beforeEach(() => {
        localStorage.clear();
    });

    test('enables hover by default', () => {
        const { result } = renderHook(
            () => useAudioPreferences()
        );

        expect(result.current.hoverEnabled).toBe(true);
    });

    test('allows disabling hover', () => {
        const { result } = renderHook(
            () => useAudioPreferences()
        );

        act(() => {
            result.current.setHoverEnabled(false);
        });

        expect(result.current.hoverEnabled).toBe(false);
    });

    test('saves preferences in localStorage', () => {
        const { result } = renderHook(
            () => useAudioPreferences()
        );

        act(() => {
            result.current.setHoverEnabled(false);
        });

        const saved = JSON.parse(
            localStorage.getItem(STORAGE_KEY)
        );

        expect(saved.hoverEnabled).toBe(false);
    });

    test('restores saved preferences', () => {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify({
                hoverEnabled: false
            })
        );

        const { result } = renderHook(
            () => useAudioPreferences()
        );

        expect(result.current.hoverEnabled).toBe(false);
    });

    test('handles invalid stored JSON', () => {
        localStorage.setItem(
            STORAGE_KEY,
            'invalid-json'
        );

        const { result } = renderHook(
            () => useAudioPreferences()
        );

        expect(result.current.hoverEnabled).toBe(true);
    });

    test('handles invalid preference values', () => {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify({
                hoverEnabled: 'invalid'
            })
        );

        const { result } = renderHook(
            () => useAudioPreferences()
        );

        expect(result.current.hoverEnabled).toBe(true);
    });

});
