# Magicalc - Windows Programmer Calculator PWA

Magicalc is a high-fidelity Progressive Web App (PWA) that recreates the Windows Programmer Calculator's mode. It is designed for software engineers and low-level developers who need precise 64-bit logic, multi-base representation, and a native-feeling desktop experience in the browser.

This project is the practical output of a workshop focused on **RALPH Loops** (Requirements, Atoms, Loop, Prototype, High-fidelity) and agentic engineering workflows.

## 🚀 Features

- **Multi-Base Real-time Display**: View values simultaneously in Hexadecimal, Decimal, Octal, and Binary.
- **Bit-Width Support**: Toggle between Qword (64-bit), Dword (32-bit), Word (16-bit), and Byte (8-bit) with accurate 2's complement overflow behavior.
- **Context-Aware Keypad**: Buttons automatically enable/disable based on the selected base (e.g., A-F are disabled in Decimal mode).
- **Standard Keyboard Shortcuts**: Full support for Windows Calculator shortcuts (F2-F5 for bases, Q/D/W/B for bit-widths, etc.).
- **PWA Offline Capability**: Installable as a standalone app with full offline support via service workers.

## 🛠 Tech Stack

- **Frontend**: React 19, TypeScript, Vite.
- **Logic**: Custom hooks using `BigInt` for precise 64-bit arithmetic and bitwise operations.
- **Styling**: Vanilla CSS designed to mimic the Windows 11 Fluent/Metro UI.
- **PWA**: `vite-plugin-pwa` for manifest generation and offline caching.
- **Testing**: Vitest and React Testing Library.

## 🔄 RALPH Loop Context

This project serves as a demonstration of the **RALPH Loop** methodology—a framework for deconstructing complex requirements into manageable "atoms" and using agentic loops to build robust, verified software.

Detailed documentation on the RALPH Loop philosophy and the workshop materials can be found in:
👉 **[docs/RALPH.md](./docs/RALPH.md)**

## 🚦 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm

### Installation

```bash
# Clone the repository
git clone <repository-url>

# Install dependencies
npm install
```

### Development

```bash
# Start the development server
npm run dev
```

### Build & Preview (PWA)

To test the PWA features and service worker:

```bash
# Build the project
npm run build

# Preview the production build
npm run preview
```

### Running Tests

```bash
npm run test
```

## 📜 Project Structure

- `src/hooks/`: Core logic including `useProgrammerCalculator` and `useKeyboardShortcuts`.
- `src/App.tsx`: Main UI component following Windows 11 aesthetics.
- `.ralph/prd.json`: The "Source of Truth" PRD used during the agentic execution.
- `progress.txt`: Detailed log of the construction process and architectural decisions.
- `AGENTS.md`: Technical patterns and "learnings" captured for future maintenance.

---
*Built with ❤️ during the RALPH Loop Workshop.*
