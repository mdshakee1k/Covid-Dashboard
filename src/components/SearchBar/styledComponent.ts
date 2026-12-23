import styled from 'styled-components';

export const SearchInputContainer = styled.div`
    width: 60%;
    height: 48px;
    border-radius: 8px;
    background: #2f2f43;
    display: flex;
    justify-content: flex-start;
    align-items: center;
    padding: 20px;
    margin-top: 20px;

    @media screen and (min-width: 768px) {
        width: 824px;
        height: 72px;
        margin-top: 60px;
        margin-bottom: 30px;
    }
`;

export const SearchIcon = styled.span`
    height: 20px;
    width: 20px;
    color: #94a3b8;

    @media screen and (min-width: 768px) {
        height: 24px;
        width: 24px;
    }
`;

export const SearchInput = styled.input`
    height: 40px;
    font-family: Roboto, sans-serif;
    font-style: normal;
    font-weight: 400;
    font-size: 12px;
    line-height: 16px;
    color: #94a3b8;
    padding: 10px;
    background-color: transparent;
    border: none;
    outline: none;
    width: 100%;

    @media screen and (min-width: 768px) {
        height: 72px;
        font-style: normal;
        font-weight: 400;
        font-size: 16px;
        line-height: 24px;
        padding-left: 20px;
    }
`;