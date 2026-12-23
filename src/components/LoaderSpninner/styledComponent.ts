import styled, { keyframes } from 'styled-components';

const spin = keyframes`
    to {
        transform: rotate(360deg);
    }
`;

export const LoaderContainer = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 100vh;
    background: #161625;
`;

export const Spinner = styled.div`
    width: 50px;
    height: 50px;
    border: 5px solid #334155;
    border-top-color: #00bfff;
    border-radius: 50%;
    animation: ${spin} 0.8s linear infinite;
`;
