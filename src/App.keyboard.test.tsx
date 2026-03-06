import { render, screen, fireEvent, act } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import App from './App';

describe('App Keyboard Shortcuts', () => {
  it('switches bases using F2-F5', () => {
    render(<App />);
    
    // Default is DEC
    expect(screen.getByText('DEC').closest('.base-row')?.className).toContain('active');

    act(() => { fireEvent.keyDown(window, { key: 'F2' }); });
    expect(screen.getByText('HEX').closest('.base-row')?.className).toContain('active');

    act(() => { fireEvent.keyDown(window, { key: 'F4' }); });
    expect(screen.getByText('OCT').closest('.base-row')?.className).toContain('active');

    act(() => { fireEvent.keyDown(window, { key: 'F5' }); });
    expect(screen.getByText('BIN').closest('.base-row')?.className).toContain('active');

    act(() => { fireEvent.keyDown(window, { key: 'F3' }); });
    expect(screen.getByText('DEC').closest('.base-row')?.className).toContain('active');
  });

  it('switches bit-widths using Q, D, W, B', () => {
    render(<App />);
    
    // Default is QWORD
    expect(screen.getByText('QWORD').className).toContain('active');

    // Switch to DEC mode to ensure Q, D, W, B are not digits
    act(() => { fireEvent.keyDown(window, { key: 'F3' }); });

    // d for DWORD
    act(() => { fireEvent.keyDown(window, { key: 'd' }); });
    expect(screen.getByText('DWORD').className).toContain('active');

    // w for WORD
    act(() => { fireEvent.keyDown(window, { key: 'w' }); });
    expect(screen.getByText('WORD').className).toContain('active');

    // b for BYTE
    act(() => { fireEvent.keyDown(window, { key: 'b' }); });
    expect(screen.getByText('BYTE').className).toContain('active');

    // q for QWORD
    act(() => { fireEvent.keyDown(window, { key: 'q' }); });
    expect(screen.getByText('QWORD').className).toContain('active');
  });

  it('inputs digits and handles backspace/clear', () => {
    render(<App />);
    
    // Switch to DEC to be sure
    act(() => { fireEvent.keyDown(window, { key: 'F3' }); });

    act(() => { fireEvent.keyDown(window, { key: '1' }); });
    act(() => { fireEvent.keyDown(window, { key: '2' }); });
    act(() => { fireEvent.keyDown(window, { key: '3' }); });

    // Target the active-value specifically
    const activeValue = document.querySelector('.active-value')!;
    expect(activeValue.textContent).toBe('123');

    // Backspace
    act(() => { fireEvent.keyDown(window, { key: 'Backspace' }); });
    expect(activeValue.textContent).toBe('12');

    // Clear (Esc)
    act(() => { fireEvent.keyDown(window, { key: 'Escape' }); });
    expect(activeValue.textContent).toBe('0');
  });

  it('does not switch bit-width if key is a valid digit in current base', () => {
    render(<App />);
    
    // Switch to HEX
    act(() => { fireEvent.keyDown(window, { key: 'F2' }); });
    expect(screen.getByText('HEX').closest('.base-row')?.className).toContain('active');

    // Press 'd' - should input 'D', not switch to DWORD
    act(() => { fireEvent.keyDown(window, { key: 'd' }); });
    const activeValue = document.querySelector('.active-value')!;
    expect(activeValue.textContent).toBe('D');
    expect(screen.getByText('QWORD').className).toContain('active'); // Still QWORD

    // Switch to DEC
    act(() => { fireEvent.keyDown(window, { key: 'F3' }); });
    // Press 'd' - should switch to DWORD
    act(() => { fireEvent.keyDown(window, { key: 'd' }); });
    expect(screen.getByText('DWORD').className).toContain('active');
  });
});
