import { Link } from 'react-router-dom';
import styled from 'styled-components';

export const NotFoundContainer = styled.main`
    min-height: 100vh;
    overflow: hidden;
    background-color: #161625;
`;

export const NotFoundContent = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    width: 100%;
    min-height: 100vh;
    padding: 24px;
`;

export const NotFoundImage = styled.img`
    max-width: min(80vw, 450px);
    height: auto;
`;

export const NotFoundTitle = styled.h1`
    color: #cbd5e1;
    font-family: Roboto, sans-serif;
    font-size: 32px;
    font-weight: 500;
    line-height: 48px;
    text-align: center;
`;

export const NotFoundMessage = styled.p`
    color: #94a3b8;
    font-family: Roboto, sans-serif;
    font-size: 20px;
    line-height: 32px;
    text-align: center;
`;

export const HomeLink = styled(Link)`
    padding: 12px 24px;
    color: #ffffff;
    background: #2563eb;
    border-radius: 12px;
    text-decoration: none;

    &:focus-visible {
        outline: 2px solid #ffffff;
        outline-offset: 2px;
    }
`;
