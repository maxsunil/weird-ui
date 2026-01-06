
# Weird UI (Tailwind UI Library)

A lightweight component library built with React, TypeScript, and Tailwind CSS.

## Installation

### From NPM (if published)
```bash
npm install weird-ui
```

### Locally (for development/testing)
You can install this library directly from your file system into another project:

```bash
npm install /path/to/tailwind-ui
```

## Usage

Import components in your React application:

```tsx
import { Button } from 'weird-ui';
import 'weird-ui/dist/index.css'; // If styles are exported (check dist output)

function App() {
  return (
    <div className="p-4">
      <Button variant="primary" onClick={() => alert('Clicked!')}>
        Primary Button
      </Button>
      
      <Button variant="secondary" className="ml-2">
        Secondary Button
      </Button>
      
      <Button variant="outline" className="ml-2">
        Outline Button
      </Button>
    </div>
  );
}
```

## Components

### Button
Supported variants:
- `primary` (default)
- `secondary`
- `outline`

Props:
- Accepts standard HTML button attributes (`onClick`, `disabled`, `type`, etc.)
- `className`: Append custom Tailwind classes.

## Development

```bash
# Install dependencies
npm install

# Build library
npm run build

# Run dev server (demos)
npm run dev

# Lint
npm run lint
```

## CLI Usage

This library includes a CLI to easily add components to your project (inspired by shadcn/ui).

### Initialize
First, initialize the project to set up utility files and install dependencies:

```bash
npx weird-ui init
```

### Add Components
To add a component to your project:

```bash
npx weird-ui add button
```

This will copy the component source code into `src/components/button` (or similar) so you can customize it directly.
