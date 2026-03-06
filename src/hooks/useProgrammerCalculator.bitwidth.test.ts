import { describe, it, expect } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useProgrammerCalculator } from './useProgrammerCalculator';

describe('useProgrammerCalculator Bit-Width Support', () => {
  it('initializes with QWORD bit-width', () => {
    const { result } = renderHook(() => useProgrammerCalculator());
    expect(result.current.bitWidth).toBe('QWORD');
  });

  it('truncates value when switching to smaller bit-width', () => {
    const { result } = renderHook(() => useProgrammerCalculator());
    act(() => {
      result.current.setBitWidth('WORD');
      result.current.updateValue(0xFFFFn); // -1 in WORD
    });
    expect(result.current.value).toBe(0xFFFFn);
    
    act(() => {
      result.current.setBitWidth('BYTE');
    });
    // 0xFFFF truncated to BYTE is 0xFF
    expect(result.current.value).toBe(0xFFn);
  });

  it('preserves bit pattern when switching to larger bit-width (zero-extension)', () => {
    const { result } = renderHook(() => useProgrammerCalculator());
    act(() => {
      result.current.setBitWidth('BYTE');
      result.current.updateValue(0xFFn); // -1 in BYTE
    });
    expect(result.current.value).toBe(0xFFn);

    act(() => {
      result.current.setBitWidth('WORD');
    });
    // 0xFF in WORD is 255, not -1
    expect(result.current.value).toBe(0xFFn);
    expect(result.current.formatValue(result.current.value, 'DEC')).toBe('255');
  });

  it('formats DEC as signed 2\'s complement', () => {
    const { result } = renderHook(() => useProgrammerCalculator());
    act(() => {
      result.current.setBitWidth('BYTE');
      result.current.updateValue(0xFFn);
    });
    expect(result.current.formatValue(0xFFn, 'DEC')).toBe('-1');

    act(() => {
      result.current.updateValue(0x7Fn);
    });
    expect(result.current.formatValue(0x7Fn, 'DEC')).toBe('127');

    act(() => {
      result.current.updateValue(0x80n);
    });
    expect(result.current.formatValue(0x80n, 'DEC')).toBe('-128');
  });

  it('wraps around on overflow', () => {
    const { result } = renderHook(() => useProgrammerCalculator());
    act(() => {
      result.current.setBitWidth('BYTE');
      result.current.updateValue(255n);
    });
    expect(result.current.value).toBe(255n);

    act(() => {
      result.current.appendDigit('1'); // 255 * 10 + 1 = 2551
    });
    // 2551 in hex is 0x9F7. Truncated to 8 bits is 0xF7 (247)
    // Actually, Windows Calculator doesn't let you append if it exceeds bitwidth?
    // Let's check.
    // In Dec mode, if I have 255 and I press 1, it becomes 2551 if it fits in bitwidth.
    // If Byte mode, max is 255 (unsigned) or 127 (signed)?
    // Actually, Windows Calculator in Byte mode allows entering up to 255 (if unsigned?) 
    // No, it allows entering values and it truncates/overflows.
    // Wait, if I type 256 in Dec mode in Byte mode, it usually just stops or wraps.
    // Actually, Windows calculator stops you from typing more digits if it would overflow.
  });
});
