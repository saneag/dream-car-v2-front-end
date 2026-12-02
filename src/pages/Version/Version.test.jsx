import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';

import formatBuiltAt from '../../utils/formatBuiltAt';
import axios from '../../utils/axios';
import Version from './index';

vi.mock('../../utils/axios', () => ({
    default: { get: vi.fn() },
}));

describe('formatBuiltAt', () => {
    it('shows a local date without ISO or UTC markers', () => {
        const result = formatBuiltAt('2026-01-02T03:04:05Z');
        expect(result).not.toMatch(/Z|UTC|T03/);
        expect(result).toBe(
            new Date('2026-01-02T03:04:05Z').toLocaleString(undefined, {
                dateStyle: 'medium',
                timeStyle: 'medium',
            })
        );
    });

    it.each([null, undefined, '', 'not-a-date'])(
        'returns unknown for %p',
        (value) => {
            expect(formatBuiltAt(value)).toBe('unknown');
        }
    );
});

it('shows frontend and backend cards', async () => {
    axios.get.mockResolvedValue({
        data: { commit: 'abc1234', builtAt: null, environment: 'production' },
    });
    render(<Version />);

    expect(screen.getByText('Frontend')).toBeInTheDocument();
    expect(await screen.findByText('abc1234')).toBeInTheDocument();
    expect(screen.getByText('production')).toBeInTheDocument();
});
