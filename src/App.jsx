import React, { useState, useRef } from 'react';
import './App.css';


function App() {
  const [codeSnippet, setCodeSnippet] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [dark, setDark] = useState(true); 

  const fileInputRef = useRef(null);

  const handleSnippetChange = (e) => setCodeSnippet(e.target.value);

  const handleKeyDown = (e) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const start = e.target.selectionStart;
      const end = e.target.selectionEnd;
      const newCode = codeSnippet.substring(0, start) + '\t' + codeSnippet.substring(end);
      setCodeSnippet(newCode);

      // Set cursor position after the inserted tab
      setTimeout(() => {
      e.target.selectionStart = e.target.selectionEnd = start + 1;
    }, 0);
}
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    const acceptedTypes = ['js', 'py', 'java', 'cs'];

    if (file) {
      const ext = file.name.split('.').pop().toLowerCase();
      if (acceptedTypes.includes(ext)) {
        setSelectedFile(file);
        setError('');
      } else {
        setError('Invalid file type. Upload .js, .py, .java, or .cs');
        setSelectedFile(null);
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (codeSnippet.trim() && selectedFile) {
      setOutput('');
      return setError('Provide either snippet OR file, not both.');
    }

    if (!codeSnippet.trim() && !selectedFile) {
      setOutput('');
      return setError('Provide code snippet or upload a file.');
    }

    setError('');
    setLoading(true);

    const formData = new FormData();
    if (selectedFile) formData.append('file', selectedFile);
    if (codeSnippet.trim()) formData.append('snippet', codeSnippet);

    try {
      const response = await fetch('/generate-test-cases', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) throw new Error(response.statusText);

      const result = await response.json();
      if (result.error) {
        setError(result.error);  
        setOutput('');            
      } else {
        setOutput(result.test_cases);
        setError('');
      }
    } catch (err) {
      console.error(err);
      setError('Error generating test cases');
      setOutput('');
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setCodeSnippet('');
    setSelectedFile(null);
    setOutput('');
    setError('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const lineCount = codeSnippet.split('\n').length;

  return (
    <div className={`App ${dark ? 'dark' : ''}`}>
      {/* Topbar */}
      <div className="topbar">
        <button className="toggle-btn" onClick={() => setDark(!dark)}>
          {dark ? "☀️ Light" : "🌙 Dark"}
        </button>
      </div>

      {/* Hero */}
      <div className="hero">
        <h1> <span> AI Test Case Generator</span></h1>
        <p>Generate test cases instantly • Auto QA</p>
      </div>

      <form onSubmit={handleSubmit} className="form-container">

        <div className="main-content">

          {/* Editor */}
          <div className="textarea-container panel">
            <div className="panel-header">
              <span>editor.snippet</span>
              <span>
                {selectedFile
                  ? selectedFile.name.split('.').pop().toUpperCase()
                  : 'AUTO'}
              </span>
            </div>

            <textarea
              value={codeSnippet}
              onChange={handleSnippetChange}
              onKeyDown={handleKeyDown}
              disabled={!!selectedFile}
              placeholder="// Paste your code here..."
            />

            <div className="char-count">
              {lineCount} lines · {codeSnippet.length} chars
            </div>
          </div>

          {/* Output */}
          <div className="output-container panel">
            <div className="panel-header">
              <span>output.results</span>
            </div>
            <div className="output-content">
              {output ? (
                <div className="output">
                  <div className="output-label">
                    GENERATED TEST CASES
                  </div>
                  <pre>{output}</pre>
                </div>
              ) : (
                  !error && (
                    <div className="output-empty">
                    </div>)
                  )}
            </div>
          </div>

        </div>

        {/* ── Bottom toolbar ── */}
        <div className="bottom-toolbar">
          {/* File upload */}
          <div className="file-upload-zone">
            <div className="file-input-wrapper">
              <label className="custom-file-btn" htmlFor="file-input">
                📂 {selectedFile ? '✓ Attached' : 'Choose file'}
                <input
                  id="file-input"
                  ref={fileInputRef}
                  type="file"
                  onChange={handleFileChange}
                  accept=".py,.js,.java,.cs"
                />
              </label>
            </div>
            {selectedFile ? (
              <span className="file-name-display" title={selectedFile.name}>
                {selectedFile.name}
              </span>
            ) : (
              <span className="file-types"> Supported file types .py .js .java .cs</span>
            )}
          </div>

          <div className="toolbar-divider" />

          {/* Actions */}
          <button
            type="button"
            className="btn-clear"
            onClick={handleClear}
          >
            ✕ Clear
          </button>

          <button
            type="submit"
            className={`btn-submit${loading ? ' loading' : ''}`}
          >
            {loading ? (
              <>
                <span className="spinner" />
                Generating…
              </>
            ) : (
              <>⚡ Generate Test Cases</>
            )}
          </button>
        </div>

        {/* Error */}
        {error && (
          <div className="error-message">
            ⚠ {error}
          </div>
        )}
      </form>
    </div>
  );
}

export default App;
