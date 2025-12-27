# Architecture & Implementation Decisions

## UI/UX Decisions

### Glassmorphism Theme
- **Decision**: Use a "near-black" background (`#0d0d0d`) with white-opacity layers for panels (`bg-white/5`).
- **Reason**: Provides a modern, premium feel requested by the product owner. High contrast ensures readability of code and concepts.

## Component Implementation Logs

### 1. The "Bit" Concept (`src/concepts/Bit.tsx`)

#### Layout Stability
- **Problem**: Adding/removing switches caused layout jitter and "snapping" from 2 rows to 1 row.
- **Solution**:
    - Container uses `flex-wrap` to allow natural wrapping on small screens.
    - Container width set to `max-w-5xl` to accommodate 8 switches in a single row comfortably on standard desktop views.
    - Switches have `flex-shrink-0` to strictly prevent browser compression layout algorithms from narrowing them during entry/exit.

#### Animation Smoothness
- **Problem**: The 8th switch entry animation felt "glitchy" or "laggy".
- **Root Cause**: AnimatePresence was animating `width` or `scale` from extremely small values (`0` or `0.5`), causing a visual disconnect where the item visibly grew into place.
- **Solution**:
    - **Removed Scale/Width transitions**: Entry is now purely `opacity: 0 -> 1`.
    - **Stable Keys**: Used `index` as the key (instead of composite keys) to ensure stable identity for index-based positions, preventing full list re-renders.

## Project Structure

### New Concept Additions
- **Pattern**: Every new concept is a self-contained component in `src/concepts/`.
- **Integration**: Must be registered in both `src/App.tsx` (Routing) and `src/components/Layout.tsx` (Sidebar).
- **Interface**: Uses `ConceptContainer` to ensure consistent header, explanation, and experiment sections.

### 2. The "Byte" Concept (`src/concepts/Byte.tsx`)

#### Fixed Array vs. Dynamic List
- **Decision**: Unlike `Bit.tsx` (dynamic add/remove), `Byte.tsx` uses a fixed 8-item array.
- **Reason**: A Byte is by definition 8 bits. Allowing 7 or 9 would be conceptually wrong.

#### Interactive Slider
- **Implementation**: Added a range input (0-255) that reverse-calculates the bits.
- **Logic**: `(val >> (7 - i)) & 1` used to extract bit values from the decimal number.
