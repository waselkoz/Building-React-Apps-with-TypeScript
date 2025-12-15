import React from 'react';
import './App.css';
import Greeting from './Greeting';
import Counter from './Counter';

function App() {
  return (
    <div className="App" style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>TypeScript Conversion</h1>

      <section style={{ marginBottom: '2rem', border: '1px solid #ccc', padding: '1rem' }}>
        <h2>Functional Component</h2>
        {/* TypeScript checks that we pass the required 'name' string prop */}
        <Greeting name="TypeScript User" />
      </section>

      <section style={{ marginBottom: '2rem', border: '1px solid #ccc', padding: '1rem' }}>
        <h2>Class Component</h2>
        <Counter />
      </section>
    </div>
  );
}

export default App;
