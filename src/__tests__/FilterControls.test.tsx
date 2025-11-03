import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import FilterControls from '../components/FilterControls';

describe('FilterControls', () => {
  const mockOnFilterChange = vi.fn();

  it('renders all filter controls', () => {
    render(<FilterControls onFilterChange={mockOnFilterChange} />);
    expect(screen.getByLabelText(/status/i)).toBeTruthy();
    expect(screen.getByLabelText(/airline/i)).toBeTruthy();
    expect(screen.getByLabelText(/time range/i)).toBeTruthy();
  });

  it('calls onFilterChange when status is changed', async () => {
    render(<FilterControls onFilterChange={mockOnFilterChange} />);
    const statusSelect = screen.getByLabelText(/status/i);
    await userEvent.selectOptions(statusSelect, 'delayed');
    
    expect(mockOnFilterChange).toHaveBeenCalledWith(expect.objectContaining({
      status: 'delayed',
    }));
  });

  it('calls onFilterChange when airline is changed', async () => {
    render(<FilterControls onFilterChange={mockOnFilterChange} />);
    const airlineInput = screen.getByLabelText(/airline/i);
    await userEvent.type(airlineInput, 'AA');
    
    expect(mockOnFilterChange).toHaveBeenCalledWith(expect.objectContaining({
      airline: 'AA',
    }));
  });

  it('calls onFilterChange when time range is changed', async () => {
    render(<FilterControls onFilterChange={mockOnFilterChange} />);
    const timeRangeSelect = screen.getByLabelText(/time range/i);
    await userEvent.selectOptions(timeRangeSelect, '24h');
    
    expect(mockOnFilterChange).toHaveBeenCalledWith(expect.objectContaining({
      timeRange: '24h',
    }));
  });
});