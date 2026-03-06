import { render, screen, fireEvent, within } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import App from './App';

describe('App keypad disabling', () => {
  const getKeypad = () => within(document.querySelector('.keypad') as HTMLElement);

  it('disables A-F in DEC mode', () => {
    render(<App />);
    const keypad = getKeypad();
    // DEC is default active base
    const btnA = keypad.getByText('A') as HTMLButtonElement;
    const btnC = keypad.getAllByText('C').find(b => b.classList.contains('digit')) as HTMLButtonElement;
    const btnF = keypad.getByText('F') as HTMLButtonElement;
    const btn9 = keypad.getByText('9') as HTMLButtonElement;
    
    expect(btnA.disabled).toBe(true);
    expect(btnC.disabled).toBe(true);
    expect(btnF.disabled).toBe(true);
    expect(btn9.disabled).toBe(false);
  });

  it('disables 8-9 and A-F in OCT mode', () => {
    render(<App />);
    const octRow = screen.getByText('OCT').parentElement;
    fireEvent.click(octRow!);
    
    const keypad = getKeypad();
    const btnA = keypad.getByText('A') as HTMLButtonElement;
    const btn8 = keypad.getByText('8') as HTMLButtonElement;
    const btn9 = keypad.getByText('9') as HTMLButtonElement;
    const btn7 = keypad.getByText('7') as HTMLButtonElement;
    
    expect(btnA.disabled).toBe(true);
    expect(btn8.disabled).toBe(true);
    expect(btn9.disabled).toBe(true);
    expect(btn7.disabled).toBe(false);
  });

  it('disables 2-9 and A-F in BIN mode', () => {
    render(<App />);
    const binRow = screen.getByText('BIN').parentElement;
    fireEvent.click(binRow!);
    
    const keypad = getKeypad();
    const btnA = keypad.getByText('A') as HTMLButtonElement;
    const btn2 = keypad.getByText('2') as HTMLButtonElement;
    const btn9 = keypad.getByText('9') as HTMLButtonElement;
    const btn1 = keypad.getByText('1') as HTMLButtonElement;
    const btn0 = keypad.getByText('0') as HTMLButtonElement;
    
    expect(btnA.disabled).toBe(true);
    expect(btn2.disabled).toBe(true);
    expect(btn9.disabled).toBe(true);
    expect(btn1.disabled).toBe(false);
    expect(btn0.disabled).toBe(false);
  });

  it('enables all digits in HEX mode', () => {
    render(<App />);
    const hexRow = screen.getByText('HEX').parentElement;
    fireEvent.click(hexRow!);
    
    const keypad = getKeypad();
    const digits = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', 'A', 'B', 'C', 'D', 'E', 'F'];
    digits.forEach(d => {
      // Find digit buttons specifically to avoid conflict with Clear (C) button
      const buttons = keypad.getAllByText(d);
      const digitBtn = buttons.find(b => b.classList.contains('digit')) as HTMLButtonElement;
      expect(digitBtn.disabled).toBe(false);
    });
  });
});
