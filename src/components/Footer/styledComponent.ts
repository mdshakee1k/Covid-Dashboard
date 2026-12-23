import styled from 'styled-components';

export const FooterContainer = styled.footer`
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    width: 100%;
    padding: 50px;
    background-color: #161625;
`;

export const FooterHeading = styled.h2`
    width: 156px;
    margin: 0;
    color: #f8fafc;
    font-family: 'Bree Serif', serif;
    font-size: 24px;
    font-weight: 400;
    line-height: 32px;
    text-align: center;
`;

export const IndiaText = styled.span`
    color: #007bff;
`;

export const FooterDescription = styled.p`
    color: #94a3b8;
    font-family: Roboto, sans-serif;
    font-size: 16px;
    font-weight: 400;
    line-height: 24px;
    text-align: center;
`;

export const FooterIcons = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 50%;

    @media screen and (min-width: 768px) {
        justify-content: space-around;
        width: 30%;
    }
`;

export const FooterIcon = styled.span`
    width: 22px;
    height: 22px;
    color: #cbd5e1;

    @media screen and (min-width: 768px) {
        width: 42px;
        height: 46px;
    }
`;
