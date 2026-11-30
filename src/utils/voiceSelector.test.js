
import { describe, test, expect } from 'vitest';
import { selectVoice } from './voiceSelector';

const voices = [
    {
        name: 'Microsoft Hedda',
        lang: 'de-DE',
        localService: true,
        default: true
    },
    {
        name: 'Microsoft Katja',
        lang: 'de-DE',
        localService: true,
        default: false
    },
    {
        name: 'Microsoft Ivan',
        lang: 'bg-BG',
        localService: true,
        default: false
    },
    {
        name: 'Microsoft Zira',
        lang: 'en-US',
        localService: true,
        default: false
    },
    {
        name: 'Google UK English Female',
        lang: 'en-GB',
        localService: false,
        default: false
    },
    {
        name: 'Google UK English Male',
        lang: 'en-GB',
        localService: false,
        default: false
    },
    {
        name: 'Google italiano',
        lang: 'it-IT',
        localService: false,
        default: false
    }
];

describe('Voice selector', () => {

    test('selects British female voice', () => {
        expect(
            selectVoice(voices, 'en-GB').name
        ).toBe('Google UK English Female');
    });

    test('selects American female voice', () => {
        expect(
            selectVoice(voices, 'en-US').name
        ).toBe('Microsoft Zira');
    });

    test('selects preferred German female voice', () => {
        expect(
            selectVoice(voices, 'de-DE').name
        ).toBe('Microsoft Katja');
    });

    test('selects available Bulgarian voice', () => {
        expect(
            selectVoice(voices, 'bg-BG').name
        ).toBe('Microsoft Ivan');
    });

    test('selects available Italian voice', () => {
        expect(
            selectVoice(voices, 'it-IT').name
        ).toBe('Google italiano');
    });

    test('returns null for unavailable language', () => {
        expect(
            selectVoice(voices, 'ja-JP')
        ).toBeNull();
    });

    test('returns null for empty voice list', () => {
        expect(
            selectVoice([], 'en-GB')
        ).toBeNull();
    });

    test('normalizes locale format', () => {
        expect(
            selectVoice(voices, 'EN_gb').name
        ).toBe('Google UK English Female');
    });

    test('does not modify original voice list', () => {
        const original = [...voices];

        selectVoice(voices, 'en-GB');

        expect(voices).toEqual(original);
    });

});
