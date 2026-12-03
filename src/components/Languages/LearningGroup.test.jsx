
import {
    describe,
    test,
    expect
} from 'vitest';

import {
    render,
    screen,
    within
} from '@testing-library/react';

import { MemoryRouter } from 'react-router-dom';

import LearningGroup from './LearningGroup';

const sampleGroup = {
    id: 'foundations',
    title: 'Foundations',
    icon: '🔤',
    color: '#DFEAF6',

    categories: [
        {
            id: 'alphabet',
            title: 'Alphabet',
            icon: '🔤',
            color: '#DFEAF6'
        },
        {
            id: 'numbers',
            title: 'Numbers',
            icon: '🔢',
            color: '#F5E9CE'
        }
    ]
};

const renderGroup = (
    group = sampleGroup,
    languageCode = 'en'
) => {

    return render(
        <MemoryRouter>
            <LearningGroup
                group={group}
                languageCode={languageCode}
            />
        </MemoryRouter>
    );
};

describe('LearningGroup', () => {

    test('renders the group title', () => {

        renderGroup();

        expect(
            screen.getByRole('heading', {
                name: 'Foundations',
                level: 3
            })
        ).toBeInTheDocument();
    });

    test('renders all group categories', () => {

        renderGroup();

        expect(
            screen.getByText('Alphabet')
        ).toBeInTheDocument();

        expect(
            screen.getByText('Numbers')
        ).toBeInTheDocument();
    });

    test('displays the category count', () => {

        renderGroup();

        expect(
            screen.getByText('2 adventures')
        ).toBeInTheDocument();
    });

    test('uses singular text for one category', () => {

        renderGroup({
            ...sampleGroup,
            categories: [sampleGroup.categories[0]]
        });

        expect(
            screen.getByText('1 adventure')
        ).toBeInTheDocument();
    });

    test('generates the correct category links', () => {

        renderGroup();

        expect(
            screen.getByRole('link', {
                name: 'Start learning Alphabet'
            })
        ).toHaveAttribute('href', '/en/alphabet');

        expect(
            screen.getByRole('link', {
                name: 'Start learning Numbers'
            })
        ).toHaveAttribute('href', '/en/numbers');
    });

    test('supports other language codes', () => {

        renderGroup(sampleGroup, 'fr');

        expect(
            screen.getByRole('link', {
                name: 'Start learning Alphabet'
            })
        ).toHaveAttribute('href', '/fr/alphabet');
    });

    test('does not render empty groups', () => {

        const { container } = renderGroup({
            ...sampleGroup,
            categories: []
        });

        expect(container).toBeEmptyDOMElement();
    });

    test('handles missing group data', () => {

        const { container } = renderGroup(null);

        expect(container).toBeEmptyDOMElement();
    });

    test('provides an accessible group region', () => {

        renderGroup();

        const region = screen.getByRole('region', {
            name: 'Foundations'
        });

        expect(region).toBeInTheDocument();

        expect(
            within(region).getAllByRole('article')
        ).toHaveLength(2);
    });


test('renders category titles as level four headings', () => {

    renderGroup();

    expect(
        screen.getByRole('heading', {
            name: 'Alphabet',
            level: 4
        })
    ).toBeInTheDocument();

});

});
