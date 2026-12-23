import styled from 'styled-components';

export const ChartsContainer = styled.section`
    width: 100%;
    margin-top: 30px;
    color: #f8fafc;
`;

export const ChartsGrid = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    width: 100%;
`;

export const ChartPanel = styled.div`
    width: 100%;
    margin-bottom: 32px;
    padding: 40px;
    overflow-x: auto;
    border-radius: 12px;
    background-color: #1c1c2b;

    &[data-metric='confirmed'] {
        background-color: #331427;
    }

    &[data-metric='active'] {
        background-color: #132240;
    }

    &[data-metric='recovered'] {
        background-color: #182829;
    }

    &[data-metric='deceased'] {
        background-color: #1c1c2b;
    }

    &[data-metric='tested'] {
        background-color: #230f41;
    }

    @media (max-width: 600px) {
        width: 100%;
        padding: 16px;
    }
`;

export const ChartTitle = styled.h2`
    margin: 0 0 16px;
    color: #cbd5e1;
    font-family: Roboto, sans-serif;
    font-size: 32px;
    font-style: normal;
    font-weight: 500;
    line-height: 48px;
`;
