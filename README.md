# Chromatic Circle

A React-based web application for visualizing harmonic relationships in music theory. This interactive tool displays chords, scales, and modes on concentric circles, making it easy to understand complex harmonic structures at a glance.

## Overview

The Chromatic Circle application uses three concentric circles to display different sets of musical notes:
- **Primary Circle** (innermost): Main harmonic structure
- **Inner Circle** (middle): Secondary harmonic information  
- **Outer Circle** (outermost): Additional harmonic context

Each circle displays the 12 chromatic notes as colored segments, with active notes highlighted in their corresponding colors and inactive notes shown in gray.

## Features

- **Interactive Input**: Type musical requests using natural language
- **Multiple Circle Display**: Visualize up to 3 different harmonic structures simultaneously
- **Chord Recognition**: Input any chord and see its notes highlighted
- **Scale/Mode Visualization**: Display scales and modes from any root note
- **Sharp/Flat Indicators**: Visual markers distinguish between enharmonic spellings
- **Color-Coded Notes**: Each note has a distinct color for easy identification

## Getting Started

### Prerequisites

- Node.js (v12 or higher)
- npm or yarn

### Installation

```bash
# Clone the repository
git clone [repository-url]
cd chromatic-circle

# Install dependencies
npm install

# Start the development server
npm start
```

The application will open in your browser at `http://localhost:3000`.

## Usage Guide

### Basic Input

The application accepts various types of musical input through the text field:

#### Chords
```
Cmaj7          # C major 7 chord
Dm7            # D minor 7 chord  
G7             # G dominant 7 chord
Am9            # A minor 9 chord
```

#### Scales and Modes
```
C major        # C major scale (same as C ionian)
D dorian       # D dorian mode
E phrygian     # E phrygian mode
F lydian       # F lydian mode
G mixolydian   # G mixolydian mode
A aeolian      # A aeolian mode (natural minor)
B locrian      # B locrian mode
```

#### Mode Abbreviations
You can use 3-letter abbreviations for modes:
```
C ion          # C ionian
D dor          # D dorian
E phr          # E phrygian
F lyd          # F lydian
G mix          # G mixolydian
A aeo          # A aeolian
B loc          # B locrian
```

#### Chromatic Scales
```
chrom#         # All notes with sharp spellings
chromb         # All notes with flat spellings
```

### Multiple Circles

Display different harmonic structures on multiple circles by separating them with commas:

```
Cmaj7, G7, Dm7        # Primary: Cmaj7, Inner: G7, Outer: Dm7
C major, C major      # Primary: C major, Inner: C major
Am7, A aeolian        # Primary: Am7, Inner: A aeolian mode
```

The first item appears on the primary circle, the second on the inner circle, and the third on the outer circle.

## Architecture

### Technology Stack

- **React 17**: UI framework
- **TypeScript**: Type safety and development experience
- **Redux Toolkit**: State management
- **teoria**: Music theory calculations and chord/scale generation
- **SVG**: Vector graphics for the circular visualization

### Key Components

#### `App.tsx`
- Main application component
- Renders the three concentric `NoteCircle` components
- Contains the `RequestInput` component

#### `NoteCircle.tsx`
- Renders a single circle with 12 note segments
- Takes position (`primary`, `inner`, `outer`) and dimensions as props
- Maps note data to visual segments

#### `TonnetzDiagram.tsx`
- Standalone Tonnetz (triangular lattice) visualization component
- Uses customizable SVG circles/triangles to show note relationships
- Styling props control fill, stroke color, stroke width, and dash pattern for every feature

#### `Segment.tsx`
- Individual note segment within a circle
- Handles active/inactive states and color changes
- Creates SVG paths for the segment shape

#### `AccidentalMarkers.tsx`
- Displays sharp/flat indicators on segments
- Shows colored bars to distinguish enharmonic spellings

#### `RequestInput.tsx`
- Text input component for user requests
- Handles form submission and dispatches to Redux store

### State Management

The application uses Redux for state management with the following structure:

```typescript
interface NoteCircleState {
    activeNotes: {
        primary: string[],
        outer: string[],
        inner: string[]
    }
    circleVisibility: {
        primary: boolean,
        outer: boolean,
        inner: boolean
    }
}
```

### Input Processing Pipeline

1. **Input Reception**: User types musical request in text field
2. **Request Parsing**: Input is split by commas for multiple circles
3. **Music Theory Processing**: Each request is processed through the `teoria` library
4. **Note Extraction**: Chord/scale notes are extracted as string arrays
5. **State Update**: Redux store is updated with new note sets
6. **Visual Update**: Components re-render with new active notes

### Visualization System

#### Circle Geometry
- Uses polar coordinates to position note segments
- Each of the 12 notes occupies 30° of the circle (360° ÷ 12)
- Segments are created as SVG paths with inner and outer radii

#### Color System
Each note has a designated color:
- C: Yellow
- C#/Db: Orange/Yellow accent
- D: Orange  
- D#/Eb: Blue/Orange accent
- E: Blue
- F: Pink
- F#/Gb: Green/Pink accent
- G: Green
- G#/Ab: Purple/Green accent
- A: Purple
- A#/Bb: Brown/Purple accent
- B: Brown

Sharp/flat accidentals are indicated with colored bars using the colors defined in the `colors.ts` constants.

## File Structure

```
src/
├── components/          # React components
│   ├── App.tsx         # Main application
│   ├── NoteCircle.tsx  # Circle visualization
│   ├── tonnetz/
│   │   ├── TonnetzCircle.tsx    # Note nodes for the lattice
│   │   ├── TonnetzDiagram.tsx   # High-level Tonnetz component
│   │   ├── TonnetzTriangle.tsx  # Triangle rendering helper
│   │   └── types.ts             # Shared style interfaces
│   ├── Segment.tsx     # Individual note segments
│   ├── AccidentalMarkers.tsx  # Sharp/flat indicators
│   └── RequestInput.tsx       # Input handling
├── constants/          # Configuration and data
│   ├── colors.ts      # Color definitions
│   ├── notes.ts       # Note definitions and mappings
│   ├── functional.ts  # Functional harmony colors
│   └── sizing.ts      # Layout constants
├── containers/         # Container components (placeholder)
├── logic/             # Business logic
│   └── inputInterpretation.ts  # Input parsing and processing
├── store/             # Redux state management
│   ├── store.ts       # Store configuration
│   ├── noteCircleSlice.ts  # Main state slice
│   └── hooks.ts       # Typed Redux hooks
└── util/              # Utility functions
    ├── pathCalculation.ts      # SVG path mathematics
    └── tonnetzGeometry.ts      # Triangular lattice helpers
```

## Customization

### Adding New Note Colors
Modify `src/constants/colors.ts` to add new colors, then update the note definitions in `src/constants/notes.ts`.

### Supporting New Chord Types
The application uses the `teoria` library for chord recognition. Most standard chord types are already supported, but you can extend the input processing in `src/logic/inputInterpretation.ts`.

### Adjusting Circle Sizes
Circle dimensions are set in the `App.tsx` component. Modify the `innerD` and `outerD` props to adjust circle sizes.

### Tonnetz Diagram
Import `TonnetzDiagram` wherever you need an equilateral Tonnetz grid. All visual aspects are controllable through props:

```tsx
import { TonnetzDiagram } from './components/tonnetz/TonnetzDiagram'

<TonnetzDiagram
  spacing={64}
  circleStyle={{
    fill: '#101010',
    labelColor: '#ffffff',
    stroke: { color: '#ffcc00', width: 3, dashArray: '4 4' }
  }}
  triangleStyle={{
    fill: '#ffd5d5',
    fillOpacity: 0.25,
    edges: {
      horizontal: { color: '#ff7f50', width: 4 },
      ascending: { color: '#00bcd4', width: 2, dashArray: '6 2' },
      descending: { color: '#4caf50', width: 2 }
    }
  }}
/>
```

- `circleStyle` lets you override fills, outline stroke (color/width/dash), label color, and radius.
- `triangleStyle` controls fill/fillOpacity plus independent styling for horizontal, ascending, and descending edges.
- `spacing` sets the base distance between circle centers (rows auto-offset by half-spacing).

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/new-feature`)
3. Make your changes
4. Add tests if applicable
5. Commit your changes (`git commit -am 'Add new feature'`)
6. Push to the branch (`git push origin feature/new-feature`)
7. Create a Pull Request

## Dependencies

- `@reduxjs/toolkit`: State management
- `react-redux`: React-Redux bindings
- `teoria`: Music theory library for chord and scale calculations
- `redux-logger`: Development logging middleware

## License

[Add your license information here]

## Acknowledgments

- Built with the excellent [`teoria`](https://github.com/saebekassebil/teoria) music theory library
- Inspired by traditional circle of fifths visualizations
