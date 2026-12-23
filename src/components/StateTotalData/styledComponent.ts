import styled from 'styled-components';

export const StatsList = styled.ul`
    display: flex;
    flex-wrap: wrap;
    justify-content: space-around;
    align-items: center;
    width: 100%;
    padding: 0;
    list-style: none;
`;

export const CategoryButton = styled.button`
    display: flex;
    flex-direction: column;
    align-items: center;
    min-width: 120px;
    margin: 0 10px;
    padding: 25px;
    color: #f8fafc;
    background: transparent;
    border: 0;
    border-radius: 12px;
    cursor: pointer;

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

    &[data-category='confirmed']:hover,
    &[data-category='confirmed'][data-selected='true'] {
        background: #331427;
    }

    &[data-category='active']:hover,
    &[data-category='active'][data-selected='true'] {
        background: #132240;
    }

    &[data-category='recovered']:hover,
    &[data-category='recovered'][data-selected='true'] {
        background: #182829;
    }

    &[data-category='deceased']:hover,
    &[data-category='deceased'][data-selected='true'] {
        background: #212230;
    }

    &:focus-visible {
        outline: 2px solid #007bff;
    }
`;

export const StatTitle = styled.span`
    font-family: Roboto, sans-serif;
    font-size: 16px;
`;

export const StatImage = styled.img`
    width: 32px;
    height: 32px;
    margin: 12px 0;
    object-fit: contain;
`;

export const StatValue = styled.span`
    font-family: Roboto, sans-serif;
    font-size: 20px;
    font-weight: 500;
`;
