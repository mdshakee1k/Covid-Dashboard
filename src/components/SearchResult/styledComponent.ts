import styled from 'styled-components';

export const ResultsList = styled.ul`
    width: 100%;
    padding: 0;
    list-style: none;
`;

export const ResultRow = styled.li`
    width: 100%;
`;

export const ResultLink = styled.a`
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    border-bottom: 0.3px solid #64748b;
    text-decoration: none;

    &:focus-visible {
        outline: 2px solid #007bff;
    }
`;

export const ResultName = styled.span`
    font-family: Roboto, sans-serif;
    font-style: normal;
    font-weight: normal;
    font-size: 16px;
    line-height: 24px;
    color: #64748b;
`;

export const ResultCode = styled.span`
    display: flex;
    align-items: center;
    margin: 5px 0px;
    padding: 4px 8px;
    background: rgba(28, 212, 212, 0.16);
    border-radius: 4px;
    font-family: 'HK Grotesk';
    font-style: normal;
    font-weight: 600;
    font-size: 16px;
    line-height: 24px;
    color: #facc15;
`;

export const ResultIcon = styled.span`
    width: 18px;
    height: 18px;
    margin-left: 5px;
`;