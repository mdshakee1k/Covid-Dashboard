import styled from 'styled-components';

export const StatsContainer = styled.div`
    display: flex;
    flex-wrap: wrap;
    justify-content: space-around;
    align-items: center;
    width: 85%;
    margin-top: 30px;

    @media screen and (min-width: 768px) {
        margin-top: 50px;
    }
`;

export const StatCard = styled.div`
    width: 148px;
    height: 148px;
    border-radius: 8px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;

    &:hover,
    &:focus-within {
        background-color: #1e1e30;
    }

    &[data-category='confirmed']:hover {
        background: #331427;
    }

    &[data-category='active']:hover {
        background: #132240;
    }

    &[data-category='recovered']:hover {
        background: #182829;
    }

    &[data-category='deceased']:hover {
        background: #212230;
    }

    @media screen and (min-width: 768px) {
        width: 264px;
        height: 232px;
        border-radius: 12px;
    }
`;

export const StatType = styled.p`
    font-family: Roboto, sans-serif;
    font-style: normal;
    font-weight: 500;
    font-size: 12px;
    line-height: 16px;
    text-align: center;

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

    @media screen and (min-width: 768px) {
        font-size: 16px;
        line-height: 24px;
    }
`;

export const StatIcon = styled.img`
    width: 32px;
    height: 32px;
    object-fit: contain;
`;

export const StatValue = styled.p`
    font-family: Roboto, sans-serif;
    font-style: normal;
    font-weight: 500;
    font-size: 16px;
    line-height: 24px;
    text-align: center;

    &[data-category='confirmed'] { color: #ff073a; }
    &[data-category='active'] { color: #007bff; }
    &[data-category='recovered'] { color: #28a745; }
    &[data-category='deceased'] { color: #6c757d; }

    @media screen and (min-width: 768px) {
        font-size: 24px;
    }
`;