import styled from 'styled-components';

export const MainContainer = styled.main`
    min-height: 100vh;
    background-color: #161625;
    color: #f8fafc;
    padding: 40px;
`;

export const AboutContainer = styled.div`
    width: 80%;
    margin-top: 64px;
    text-align: left;
`;

export const AboutTitle = styled.h1`
    font-family: Roboto, sans-serif;
    font-style: normal;
    font-weight: 500;
    font-size: 48px;
    line-height: 64px;
    color: #f8fafc;
`;

export const AboutDescription = styled.p`
    font-family: Roboto, sans-serif;
    font-style: normal;
    font-weight: normal;
    font-size: 18px;
    line-height: 24px;
    color: #94a3b8;
`;

export const AboutVaccineTitle = styled.p`
    font-family: Roboto, sans-serif;
    font-style: normal;
    font-weight: 500;
    font-size: 24px;
    line-height: 36px;
    color: #e2e8f0;
`;

export const ContentArea = styled.div`
    margin-top: 32px;
`;

export const FactList = styled.ul`
    margin-top: 32px;
    padding: 0;
    list-style: none;
`;
