import type { JSX } from 'react';
import { Route, Routes } from 'react-router-dom';
import About from './components/About';
import Home from './components/Home';
import NotFound from './components/NotFound';
import StateWiseCases from './components/StateWiseCases';
import { GlobalStyles } from './styledComponent.ts';

const App = (): JSX.Element => (
    <>
        <GlobalStyles />
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/state/:stateCode" element={<StateWiseCases />} />
            <Route path="*" element={<NotFound />} />
        </Routes>
    </>
);

export default App;
