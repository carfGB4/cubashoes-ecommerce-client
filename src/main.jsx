import React from 'react';
import { createRoot } from 'react-dom/client';
import { ClerkProvider } from '@clerk/react';
import App from './App.jsx';
import './styles.css';

const root = createRoot(document.getElementById('root'));
const publishableKey = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

function SetupScreen() {
  return (
    <main className="setup-screen">
      <div className="setup-card">
        <div className="brand-mark">CS</div>
        <p className="eyebrow">CUBA SHOES · SETUP</p>
        <h1>Un último paso antes de salir a la calle.</h1>
        <p>Configura Clerk para activar el inicio de sesión y el panel de usuario.</p>
        <code>client/.env → VITE_CLERK_PUBLISHABLE_KEY</code>
        <p className="setup-muted">Copia <strong>client/.env.example</strong> como <strong>client/.env</strong>, añade tu clave pública de Clerk y reinicia Vite.</p>
      </div>
    </main>
  );
}

if (!publishableKey) {
  root.render(<SetupScreen />);
} else {
  root.render(
    <React.StrictMode>
      <ClerkProvider publishableKey={publishableKey}>
        <App />
      </ClerkProvider>
    </React.StrictMode>
  );
}
