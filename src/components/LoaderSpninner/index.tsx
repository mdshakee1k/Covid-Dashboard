import type { JSX } from 'react';
import { LoaderContainer, Spinner } from './styledComponent.ts';

const LoaderSpinner = (): JSX.Element => (
    <LoaderContainer role="status" aria-label="Loading">
        <Spinner />
    </LoaderContainer>
);

export default LoaderSpinner