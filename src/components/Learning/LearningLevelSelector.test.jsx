
import { useState } from 'react';

import {
    describe,
    test,
    expect,
    vi
} from 'vitest';

import {
    render,
    screen,
    fireEvent
} from '@testing-library/react';

import userEvent from '@testing-library/user-event';

import LearningLevelSelector from './LearningLevelSelector';

const sampleLevels = [
    {
        id: 'beginner',
        level: 1,
        title: 'Beginner',
        icon: '🌱',
        color: '#E3EDDF',
        itemCount: 10
    },
    {
        id: 'explorer',
        level: 2,
        title: 'Explorer',
        icon: '🌿',
        color: '#DFEAF6',
        itemCount: 5
    },
    {
        id: 'adventurer',
        level: 3,
        title: 'Adventurer',
        icon: '🌷',
        color: '#F5E9CE',
        itemCount: 1
    }
];

const renderSelector = (props = {}) => {

    return render(
        <LearningLevelSelector
            levels={sampleLevels}
            selectedLevel={1}
            onLevelChange={vi.fn()}
            {...props}
        />
    );
};

describe('LearningLevelSelector', () => {

    test('renders the selector heading', () => {

        renderSelector();

        expect(
            screen.getByRole('heading', {
                name: 'Choose your level'
            })
        ).toBeInTheDocument();
    });

    test('renders all available levels', () => {

        renderSelector();

        expect(
            screen.getAllByRole('button')
        ).toHaveLength(3);
    });

    test('renders level titles', () => {

        renderSelector();

        expect(screen.getByText('Beginner'))
            .toBeInTheDocument();

        expect(screen.getByText('Explorer'))
            .toBeInTheDocument();

        expect(screen.getByText('Adventurer'))
            .toBeInTheDocument();
    });

    test('displays learning item counts', () => {

        renderSelector();

        expect(screen.getByText('10 items'))
            .toBeInTheDocument();

        expect(screen.getByText('5 items'))
            .toBeInTheDocument();
    });

    test('uses singular text for one item', () => {

        renderSelector();

        expect(screen.getByText('1 item'))
            .toBeInTheDocument();
    });

    test('marks the selected level as pressed', () => {

        renderSelector();

        expect(
            screen.getByRole('button', {
                name: /Beginner/
            })
        ).toHaveAttribute('aria-pressed', 'true');
    });

    test('marks other levels as not pressed', () => {

        renderSelector();

        expect(
            screen.getByRole('button', {
                name: /Explorer/
            })
        ).toHaveAttribute('aria-pressed', 'false');
    });

    test('calls the level change callback', () => {

        const onLevelChange = vi.fn();

        renderSelector({ onLevelChange });

        fireEvent.click(
            screen.getByRole('button', {
                name: /Explorer/
            })
        );

        expect(onLevelChange)
            .toHaveBeenCalledWith(2);
    });

    test('supports a different selected level', () => {

        renderSelector({ selectedLevel: 3 });

        expect(
            screen.getByRole('button', {
                name: /Adventurer/
            })
        ).toHaveAttribute('aria-pressed', 'true');
    });

    test('does not render a single available level', () => {

        const { container } = renderSelector({
            levels: [sampleLevels[0]]
        });

        expect(container).toBeEmptyDOMElement();
    });

    test('does not render an empty level collection', () => {

        const { container } = renderSelector({
            levels: []
        });

        expect(container).toBeEmptyDOMElement();
    });

    test('handles missing levels', () => {

        const { container } = renderSelector({
            levels: undefined
        });

        expect(container).toBeEmptyDOMElement();
    });

    test('provides an accessible region', () => {

        renderSelector();

        expect(
            screen.getByRole('region', {
                name: 'Choose your level'
            })
        ).toBeInTheDocument();
    });

    test('does not disable available levels', () => {

        renderSelector();

        screen.getAllByRole('button')
            .forEach(button => {
                expect(button).toBeEnabled();
            });
    });

    test('supports keyboard selection', async () => {

        const user = userEvent.setup();
        const onLevelChange = vi.fn();

        renderSelector({ onLevelChange });

        await user.tab();
        await user.tab();

        expect(
            screen.getByRole('button', {
                name: /Explorer/
            })
        ).toHaveFocus();

        await user.keyboard('{Enter}');

        expect(onLevelChange)
            .toHaveBeenCalledWith(2);
    });

    test('updates selection in a controlled component', () => {

        const TestWrapper = () => {

            const [selectedLevel, setSelectedLevel] =
                useState(1);

            return (
                <LearningLevelSelector
                    levels={sampleLevels}
                    selectedLevel={selectedLevel}
                    onLevelChange={setSelectedLevel}
                />
            );
        };

        render(<TestWrapper />);

        fireEvent.click(
            screen.getByRole('button', {
                name: /Adventurer/
            })
        );

        expect(
            screen.getByRole('button', {
                name: /Adventurer/
            })
        ).toHaveAttribute('aria-pressed', 'true');

        expect(
            screen.getByRole('button', {
                name: /Beginner/
            })
        ).toHaveAttribute('aria-pressed', 'false');
    });

});
