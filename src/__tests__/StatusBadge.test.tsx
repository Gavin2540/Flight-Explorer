import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import StatusBadge from '../components/StatusBadge';

describe('StatusBadge', () => {
  const statuses = ['scheduled', 'active', 'landed', 'delayed', 'cancelled', 'unknown'];

  it('renders all status types with correct text', () => {
    statuses.forEach(status => {
      const { unmount } = render(<StatusBadge status={status} />);
      expect(screen.getByText(new RegExp(`^${status}$`, 'i'))).toBeTruthy();
      unmount();
    });
  });

  it('applies custom className when provided', () => {
    const customClass = 'test-custom-class';
    render(<StatusBadge status="active" className={customClass} />);
    const badge = screen.getByText(/active/i);
    expect(badge.className).toContain(customClass);
  });

  it('applies correct color classes based on status', () => {
    const { rerender } = render(<StatusBadge status="active" />);
    expect(screen.getByText(/active/i).className).toContain('bg-green-100');

    rerender(<StatusBadge status="delayed" />);
    expect(screen.getByText(/delayed/i).className).toContain('bg-yellow-100');

    rerender(<StatusBadge status="cancelled" />);
    expect(screen.getByText(/cancelled/i).className).toContain('bg-red-100');
  });
});