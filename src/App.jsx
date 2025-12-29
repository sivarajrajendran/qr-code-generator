import React from 'react';
import QRCodeGenerator from './components/QRCodeGenerator';
import './components/QRCodeGenerator.css';

function App() {
  return (
    <div className="app-container">
      <header className="app-header">
        <h1>QR Code Generator</h1>
        <p>Generate your QR code in seconds</p>
      </header>
      <main>
        <QRCodeGenerator />
      </main>
    </div>
  );
}

export default App;
