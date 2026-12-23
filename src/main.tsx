import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import App from './App.tsx';
import { CovidProvider } from './context/CovidProvider.tsx';

const rootElement = document.getElementById('root');

if (!rootElement) {
    throw new Error('Root element was not found.');
}

createRoot(rootElement).render(
    <StrictMode>
        <HashRouter>
            <CovidProvider>
                <App />
            </CovidProvider>
        </HashRouter>
    </StrictMode>,
);
