import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import App from './App';

describe('App component', () => {
  it('renders the multi-base display', () => {
    render(<App />);
    expect(screen.getByText('HEX')).toBeDefined();
    expect(screen.getByText('DEC')).toBeDefined();
    expect(screen.getByText('OCT')).toBeDefined();
    expect(screen.getByText('BIN')).toBeDefined();
  });

  it('updates displays when a digit is clicked', () => {
    render(<App />);
    // Initial state is DEC
    const btn5 = screen.getByText('5');
    fireEvent.click(btn5);
    
    // Check if displays are updated
    // 5 in DEC is 5 in HEX, 5 in OCT, 101 in BIN
    // We expect some elements to contain these values.
    // In our implementation, values are in divs with class 'base-value'
    const hexVal = screen.getByText('HEX').parentElement?.querySelector('.base-value');
    const binVal = screen.getByText('BIN').parentElement?.querySelector('.base-value');
    
    expect(hexVal?.textContent).toBe('5');
    expect(binVal?.textContent).toBe('0000 0000 0000 0000 0000 0000 0000 0000 0000 0000 0000 0000 0000 0000 0000 0101');
  });

  it('switches base when a row is clicked', () => {
    render(<App />);
    const hexRow = screen.getByText('HEX').parentElement;
    fireEvent.click(hexRow!);
    
    // Now HEX should be active
    expect(hexRow?.className).toContain('active');
    
    // 'A' should be enabled
    const btnA = screen.getByText('A') as HTMLButtonElement;
    expect(btnA.disabled).toBe(false);
  });
});
