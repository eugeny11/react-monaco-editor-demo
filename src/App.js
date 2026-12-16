import React, { useState } from 'react';
import Editor from '@monaco-editor/react';
import './App.css';

const initialCode = {
    javascript: 'console.log("Hello, world!");',
    python: 'print("Hello, world!")'
};

async function mockServer(language, code) {

    await new Promise(resolve => setTimeout(resolve, 1000));

    if (!code.trim()) {
        throw new Error('No code provided.');
    }

    if (code.length > 500) {
        throw new Error('Demo limit: 500 characters.');
    }

    if (code.includes('DEMO_ERROR')) {
        throw new Error('Simulated execution error.');
    }

    return {
        output: `Simulation completed (${language}).\n\n${code}`
    };
}

function App() {

    const [language, setLanguage] = useState('javascript');
    const [drafts, setDrafts] = useState(initialCode);
    const [output, setOutput] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const code = drafts[language];

    const handleLanguageChange = (event) => {
        setLanguage(event.target.value);
        setOutput('');
    };

    const handleCodeChange = (value) => {
        setDrafts(previous => ({
            ...previous,
            [language]: value ?? ''
        }));
    };

    const handleRun = async () => {

        setOutput('Running simulation...');
        setIsLoading(true);

        try {
            const response = await mockServer(language, code);

            setOutput(response.output);

        } catch (error) {

            setOutput(`Error: ${error.message}`);

        } finally {

            setIsLoading(false);
        }
    };

    return (
        <main className="app_container">

            <header className="header">
                <h1>Interactive Code Editor</h1>
                <p>
                    Write and edit JavaScript or Python code
                    with syntax highlighting and simulated execution.
                </p>
            </header>

            <select
                className="language-selector"
                aria-label="Programming language"
                value={language}
                onChange={handleLanguageChange}
                disabled={isLoading}
            >
                <option value="javascript">JavaScript</option>
                <option value="python">Python</option>
            </select>

            <div className="monaco-editor-container">

                <Editor
                    height="100%"
                    language={language}
                    value={code}
                    onChange={handleCodeChange}
                    options={{
                        fontSize: 14,
                        minimap: { enabled: false },
                        automaticLayout: true,
                        readOnly: isLoading
                    }}
                />

            </div>

            <button
                className="app_button"
                onClick={handleRun}
                disabled={isLoading}
            >
                {isLoading ? 'Running...' : 'Simulate Run'}
            </button>

            <section
                className="output_container"
                aria-live="polite"
            >
                <h3>Simulation Output</h3>

                <pre className="output">
                    {output || 'Your simulation result will appear here.'}
                </pre>
            </section>

            <footer className="footer">
                <p>
                    Portfolio demonstration — no code is actually executed.
                </p>
                <p>Originally developed in 2024.</p>
            </footer>

        </main>
    );
}

export default App;