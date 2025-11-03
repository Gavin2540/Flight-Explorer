// Airport list tests
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import AirportInput from '../components/AirportInput';

describe('AirportInput', () => {
  const mockOnChange = vi.fn();
  
  beforeEach(() => {
    mockOnChange.mockClear();
  });

  it('shows suggestions when typing a matching query', async () => {
    render(
      <AirportInput
        id="test-airport"
        label="Test Airport"
        value=""
        onChange={mockOnChange}
      />
    );

    const input = screen.getByRole('textbox');
    await userEvent.type(input, 'new');

    // Should show New York (JFK) in suggestions
    expect(screen.getByText(/New York/)).toBeTruthy();
  });

  it('selects airport on click', async () => {
    render(
      <AirportInput
        id="test-airport"
        label="Test Airport"
        value=""
        onChange={mockOnChange}
      />
    );

    const input = screen.getByRole('textbox');
    await userEvent.type(input, 'lax');

    // Click the LAX suggestion
    const suggestion = screen.getByText('LAX');
    fireEvent.click(suggestion);

    expect(mockOnChange).toHaveBeenCalledWith(
      expect.objectContaining({
        code: 'LAX',
        city: 'Los Angeles'
      })
    );
  });

  it('handles keyboard navigation', async () => {
    render(
      <AirportInput
        id="test-airport"
        label="Test Airport"
        value=""
        onChange={mockOnChange}
      />
    );

    const input = screen.getByRole('textbox');
    await userEvent.type(input, 'a');

    // Press down arrow to highlight first suggestion
    fireEvent.keyDown(input, { key: 'ArrowDown' });
    
    // Press enter to select it
    fireEvent.keyDown(input, { key: 'Enter' });

    expect(mockOnChange).toHaveBeenCalledWith(
      expect.objectContaining({
        code: expect.any(String),
        city: expect.any(String)
      })
    );
  });

  it('clears suggestions on escape', async () => {
    render(
      <AirportInput
        id="test-airport"
        label="Test Airport"
        value=""
        onChange={mockOnChange}
      />
    );

    const input = screen.getByRole('textbox');
    await userEvent.type(input, 'new');

    expect(screen.getByText(/New York/)).toBeTruthy();

    fireEvent.keyDown(input, { key: 'Escape' });

    // Suggestions should be cleared
    expect(screen.queryByText(/New York/)).toBeFalsy();
  });
});