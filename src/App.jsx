import React from 'react';
import ViteLogo from './assets/vite.svg';
import ReactLogo from './assets/react.svg';

export default function App() {
  return (
    <main className="app">
      <h1>Vite + React</h1>
      <div className="logos">
        <figure>
          <img src={ViteLogo} alt="Vite logo" className="logo" />
          <figcaption>Vite</figcaption>
        </figure>
        <figure>
          <img src={ReactLogo} alt="React logo" className="logo" />
          <figcaption>React</figcaption>
        </figure>
      </div>
    </main>
  );
}
