import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import '@fontsource/space-grotesk/400.css';
import '@fontsource/space-grotesk/700.css';
import '@fontsource/space-mono/400.css';
import '@fontsource/space-mono/700.css';
import './index.css';

createRoot(getElementByIdOrThrow('root')).render(<App />);

function getElementByIdOrThrow(id) {
  const el = document.getElementById(id);
  if (!el) throw new Error(`Root element #${id} not found`);
  return el;
}
