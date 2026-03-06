import { useProgrammerCalculator, type Base, type BitWidth } from './hooks/useProgrammerCalculator';
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts';
import './App.css';

const BASES: Base[] = ['HEX', 'DEC', 'OCT', 'BIN'];
const BIT_WIDTHS: BitWidth[] = ['QWORD', 'DWORD', 'WORD', 'BYTE'];

function App() {
  const { 
    value, 
    activeBase, 
    bitWidth,
    operator,
    setBase, 
    setBitWidth,
    appendDigit, 
    deleteLastDigit,
    setOperation,
    calculateResult,
    negate,
    bitwiseNot,
    clear, 
    formatValue 
  } = useProgrammerCalculator();

  const isDigitDisabled = (digit: string) => {
    const dValue = parseInt(digit, 16);
    if (isNaN(dValue)) return true; // Non-hex characters are always disabled as digits
    if (activeBase === 'BIN') return dValue > 1;
    if (activeBase === 'OCT') return dValue > 7;
    if (activeBase === 'DEC') return dValue > 9;
    return false; // HEX allows all
  };

  useKeyboardShortcuts({
    setBase,
    setBitWidth,
    appendDigit,
    clear,
    deleteLastDigit,
    isDigitDisabled,
    calculateResult,
    setOperation,
  });

  return (
    <div className="calculator">
      <div className="display-area">
        <div className="active-value">
          {formatValue(value, activeBase)}
        </div>
        
        <div className="base-display-container">
          {BASES.map((base) => (
            <div 
              key={base}
              className={`base-row ${activeBase === base ? 'active' : ''}`}
              onClick={() => setBase(base)}
            >
              <div className="base-label">{base}</div>
              <div className="base-value">{formatValue(value, base)}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="controls-area">
        <div className="bit-width-toggle">
          {BIT_WIDTHS.map((width) => (
            <button
              key={width}
              className={`bit-width-btn ${bitWidth === width ? 'active' : ''}`}
              onClick={() => setBitWidth(width)}
            >
              {width}
            </button>
          ))}
        </div>
      </div>

      <div className="keypad">
        {/* Row 1: A-F for Hex */}
        <button className="digit" onClick={() => appendDigit('A')} disabled={isDigitDisabled('A')}>A</button>
        <button className="digit" onClick={() => appendDigit('B')} disabled={isDigitDisabled('B')}>B</button>
        <button className="digit" onClick={() => appendDigit('C')} disabled={isDigitDisabled('C')}>C</button>
        <button className="digit" onClick={() => appendDigit('D')} disabled={isDigitDisabled('D')}>D</button>
        <button className="digit" onClick={() => appendDigit('E')} disabled={isDigitDisabled('E')}>E</button>
        <button className="digit" onClick={() => appendDigit('F')} disabled={isDigitDisabled('F')}>F</button>

        {/* Row 2: 7-9 + operators (simplified) */}
        <button className="digit" onClick={() => appendDigit('7')} disabled={isDigitDisabled('7')}>7</button>
        <button className="digit" onClick={() => appendDigit('8')} disabled={isDigitDisabled('8')}>8</button>
        <button className="digit" onClick={() => appendDigit('9')} disabled={isDigitDisabled('9')}>9</button>
        <button className="special" onClick={clear}>C</button>
        <button className="special" onClick={deleteLastDigit}>⌫</button>
        <button className="special" onClick={clear}>CE</button>

        {/* Row 3: 4-6 + bitwise */}
        <button className="digit" onClick={() => appendDigit('4')} disabled={isDigitDisabled('4')}>4</button>
        <button className="digit" onClick={() => appendDigit('5')} disabled={isDigitDisabled('5')}>5</button>
        <button className="digit" onClick={() => appendDigit('6')} disabled={isDigitDisabled('6')}>6</button>
        <button className={`operator ${operator === 'OR' ? 'active' : ''}`} onClick={() => setOperation('OR')}>OR</button>
        <button className={`operator ${operator === 'XOR' ? 'active' : ''}`} onClick={() => setOperation('XOR')}>XOR</button>
        <button className="operator" onClick={bitwiseNot}>NOT</button>

        {/* Row 4: 1-3 + bitwise */}
        <button className="digit" onClick={() => appendDigit('1')} disabled={isDigitDisabled('1')}>1</button>
        <button className="digit" onClick={() => appendDigit('2')} disabled={isDigitDisabled('2')}>2</button>
        <button className="digit" onClick={() => appendDigit('3')} disabled={isDigitDisabled('3')}>3</button>
        <button className={`operator ${operator === 'AND' ? 'active' : ''}`} onClick={() => setOperation('AND')}>AND</button>
        <button className={`operator ${operator === 'Lsh' ? 'active' : ''}`} onClick={() => setOperation('Lsh')}>Lsh</button>
        <button className={`operator ${operator === 'Rsh' ? 'active' : ''}`} onClick={() => setOperation('Rsh')}>Rsh</button>

        {/* Row 5: 0, signs, etc. */}
        <button className="operator" disabled>(</button>
        <button className="operator" disabled>)</button>
        <button className="digit" onClick={() => appendDigit('0')} disabled={isDigitDisabled('0')}>0</button>
        <button className="operator" onClick={negate}>±</button>
        <button className={`operator ${operator === '/' ? 'active' : ''}`} onClick={() => setOperation('/')}>/</button>
        <button className={`operator ${operator === '*' ? 'active' : ''}`} onClick={() => setOperation('*')}>*</button>

        {/* Row 6: math */}
        <button className="operator" disabled>MS</button>
        <button className="operator" disabled>M+</button>
        <button className="operator" disabled>M-</button>
        <button className={`operator ${operator === '-' ? 'active' : ''}`} onClick={() => setOperation('-')}>-</button>
        <button className={`operator ${operator === '+' ? 'active' : ''}`} onClick={() => setOperation('+')}>+</button>
        <button className="operator equals" onClick={calculateResult}>=</button>
      </div>
    </div>
  );
}

export default App;
