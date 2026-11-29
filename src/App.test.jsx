
import {
    render,
    screen,
    fireEvent,
    within
} from '@testing-library/react';

import { MemoryRouter } from 'react-router-dom';
import { describe, test, expect } from 'vitest';

import App from './App';

const renderApp = (path = '/') => {
    return render(
        <MemoryRouter initialEntries={[path]}>
            <App />
        </MemoryRouter>
    );
};

describe('Learn Languages for Kids', () => {

    test('renders the homepage', () => {
        renderApp('/');

        expect(
            screen.getByRole('heading', {
                name: 'Choose your language'
            })
        ).toBeInTheDocument();
    });

    test('renders English categories', () => {
        renderApp('/en');

        expect(screen.getByText('Alphabet'))
            .toBeInTheDocument();

        expect(screen.getByText('Animals'))
            .toBeInTheDocument();
    });

    test('renders the animals page', () => {
        renderApp('/en/animals');

        expect(screen.getByText('Dog'))
            .toBeInTheDocument();

        expect(screen.getByText('Cat'))
            .toBeInTheDocument();

        expect(screen.getByText('Elephant'))
            .toBeInTheDocument();
    });

    test('renders all ten animal cards', () => {
        renderApp('/en/animals');

        const main = screen.getByRole('main');

        expect(
            within(main).getAllByRole('article')
        ).toHaveLength(10);
    });

    test('renders all 26 alphabet cards', () => {
        renderApp('/en/alphabet');

        const main = screen.getByRole('main');

        expect(
            within(main).getAllByRole('article')
        ).toHaveLength(26);

        expect(within(main).getByText('A'))
            .toBeInTheDocument();

        expect(within(main).getByText('z'))
            .toBeInTheDocument();
    });

    test('handles an unknown language', () => {
        renderApp('/xyz');

        expect(
            screen.getByText('Language not available')
        ).toBeInTheDocument();
    });

    test('handles an unavailable language', () => {
        renderApp('/bg');

        expect(
            screen.getByText('Language not available')
        ).toBeInTheDocument();
    });

    test('handles an unknown category', () => {
        renderApp('/en/unknown');

        expect(
            screen.getByText('Adventure not found')
        ).toBeInTheDocument();
    });

    test('navigates from English to Animals', () => {
        renderApp('/en');

        fireEvent.click(
            screen.getByRole('link', {
                name: 'Start learning Animals'
            })
        );

        expect(
            screen.getByRole('heading', {
                name: 'Animals',
                level: 1
            })
        ).toBeInTheDocument();

        expect(screen.getByText('Dog'))
            .toBeInTheDocument();
    });

    test('shows English as available', () => {
        renderApp('/');

        expect(
            screen.getByRole('link', {
                name: 'Start learning English'
            })
        ).toHaveAttribute('href', '/en');
    });

    test('shows unavailable languages as coming soon', () => {
        renderApp('/');

        const main = screen.getByRole('main');

        expect(
            within(main).getAllByText('Coming soon')
        ).toHaveLength(3);
    });

    test('shows fairy tales as coming soon', () => {
        renderApp('/en');

        expect(screen.getByText('Fairy Tales'))
            .toBeInTheDocument();

        expect(
            screen.getByText('Coming soon')
        ).toBeInTheDocument();
    });

    test('handles an unknown nested route', () => {
        renderApp('/en/animals/unknown');

        expect(
            screen.getByText('Language not available')
        ).toBeInTheDocument();
    });

});
