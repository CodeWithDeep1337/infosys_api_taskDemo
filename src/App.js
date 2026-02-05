import React from 'react';
import ApiDemo from './components/ApiDemo';
import './App.css';

function App() {
  return (
    <div className="App">
      <nav className="navbar navbar-dark bg-dark">
        <div className="container-fluid">
          <span className="navbar-brand mb-0 h1">React API Request Demo</span>
        </div>
      </nav>
      <main className="py-5">
        <ApiDemo />
      </main>
    </div>
  );
}

export default App;
