# React Monaco Editor Demo

An interactive browser-based code editor built with React and Monaco Editor. The project demonstrates programming language selection, syntax highlighting, independent editor state and simulated asynchronous code execution.

Originally developed in 2024 and refined in 2026 for the Nemeton Web Portals engineering portfolio.

## Features

- Monaco Editor integration.
- JavaScript and Python syntax highlighting.
- Independent code drafts for each programming language.
- Asynchronous execution simulation.
- Input validation and simulated error handling.
- Loading state and disabled controls during processing.
- Responsive interface.

## Technology Stack

- React 18
- JavaScript (ES6+)
- Monaco Editor
- React Hooks
- HTML5 / CSS3
- Create React App

## How It Works

1. Select JavaScript or Python.
2. Write or modify code in the editor.
3. Click **Simulate Run**.
4. The application processes the input through an asynchronous mock adapter.
5. The result or an error message appears in the output panel.

Switching between languages preserves their individual code drafts during the current session.

## Simulation Scenarios

| Input | Result |
| --- | --- |
| Valid non-empty input | Successful simulation |
| Empty input | Validation error |
| More than 500 characters | Demo length limit error |
| Input containing `DEMO_ERROR` | Simulated execution error |

The mock adapter introduces a one-second delay to demonstrate asynchronous processing.

## Project Structure

```text
src/
├── App.js       # Editor state, event handlers and mock adapter
├── App.css      # Application layout and responsive styles
├── index.js     # React entry point
└── index.css    # Global styles

public/
└── index.html   # Application HTML template
```

## Local Installation

```bash
git clone https://github.com/eugeny11/react-monaco-editor-demo.git
cd react-monaco-editor-demo
npm ci
npm start
```

Open http://localhost:3000 in your browser.

## Production Build

```bash
npm run build
```

The production files are generated in the `build` directory.

## Project Limitations

This application is a frontend demonstration, not a real code execution environment.

Code is not executed or transmitted to a remote server. Successful simulation responses echo the entered code rather than its runtime output.

Editor drafts are stored in React state and are not persisted after a page reload.

## Portfolio Context

The project demonstrates third-party component integration, React state management, asynchronous workflows, validation and responsive interface development.

## Author

Eugeny Yakovlev — Nemeton Web Portals
