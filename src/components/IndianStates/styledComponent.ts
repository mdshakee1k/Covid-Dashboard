import { Link } from 'react-router-dom';
import styled from 'styled-components';

export const StateStatsContainer = styled.ul`
    width: 1150px;
    margin: 0;
    padding: 0;
    list-style: none;
`;

export const StateRow = styled.li`
    display: grid;
    grid-template-columns: 320px repeat(5, minmax(150px, 1fr));
    align-items: center;
    min-height: 64px;
    border-bottom: 1px solid #334155;
    font-family: Roboto, sans-serif;
    font-size: 14px;
`;

export const StateNameLink = styled(Link)`
    padding: 0 32px;
    color: #f1f5f9;
    font-weight: 500;
    line-height: 24px;
    text-decoration: none;

    &:focus-visible {
        outline: 2px solid #007bff;
    }
`;

export const StateValue = styled.p`
    width: 150px;
    margin: 0;
    text-align: center;
    font-weight: 500;
    line-height: 24px;

    &[data-category='confirmed'] {
        color: #ff073a;
    }

    &[data-category='active'] {
        color: #007bff;
    }

    &[data-category='recovered'] {
        color: #28a745;
    }

    &[data-category='deceased'] {
        color: #6c757d;
    }

    &[data-category='population'] {
        color: #94a3b8;
    }
`;
