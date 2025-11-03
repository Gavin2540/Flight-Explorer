/// <reference types="@testing-library/jest-dom" />
import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import LoadingSpinner from '../components/LoadingSpinner';

describe('LoadingSpinner', () => {
  it('renders with default size', () => {
    const { container } = render(<LoadingSpinner />);
    const spinner = container.querySelector('[class*="h-8 w-8"]');
  expect(spinner).toBeInTheDocument();
  });

  it('applies custom size classes', () => {
    const { container } = render(<LoadingSpinner size="lg" />);
    const spinner = container.querySelector('[class*="h-12 w-12"]');
  expect(spinner).toBeInTheDocument();
  });

  it('applies custom className', () => {
    const customClass = 'my-custom-class';
    const { container } = render(<LoadingSpinner className={customClass} />);
  const wrapper = container.firstChild as HTMLElement;
  expect(wrapper).toHaveClass('flex', customClass);
  });
});