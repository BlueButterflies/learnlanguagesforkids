
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, test, expect } from 'vitest';
import App from './App';

describe('Learn Languages for Kids', () => {

    test('renders English categories', () => {
        render(
            <MemoryRouter initialEntries={['/en']}>
                <App />
            </MemoryRouter>
        );

        expect(screen.getByText('Alphabet')).toBeInTheDocument();
        expect(screen.getByText('Animals')).toBeInTheDocument();
    });

    test('renders the animals page', () => {
        render(
            <MemoryRouter initialEntries={['/en/animals']}>
                <App />
            </MemoryRouter>
        );

        expect(screen.getByText('Dog')).toBeInTheDocument();
        expect(screen.getByText('Cat')).toBeInTheDocument();
        expect(screen.getByText('Elephant')).toBeInTheDocument();
    });

});
