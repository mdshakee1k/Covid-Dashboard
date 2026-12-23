import styled from 'styled-components';

export const StatePage = styled.main`
    display: flex;
    flex-direction: column;
    align-items: center;
    min-height: 100vh;
    padding-bottom: 100px;
    overflow-x: hidden;
    background: #161625;
`;

export const StateDetails = styled.section`
    width: 80%;
    margin-top: 64px;
`;

export const StateNameRow = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
`;

export const StateName = styled.h1`
    display: flex;
    align-items: center;
    min-height: 64px;
    margin: 10px;
    padding: 0 20px;
    color: #0ea5e9;
    background: rgba(2, 132, 199, 0.16);
    border-radius: 32px;
    font-family: 'HK Grotesk', sans-serif;
    font-size: 32px;
    font-weight: 600;
    line-height: 48px;

    @media (max-width: 600px) {
        font-size: 16px;
    }
`;

export const TestedSummary = styled.div`
    text-align: right;
`;

export const SummaryLabel = styled.p`
    margin: 0;
    color: #94a3b8;
    font-family: Roboto, sans-serif;
    font-size: 16px;
    font-weight: 500;
    line-height: 24px;

    @media (max-width: 600px) {
        font-size: 12px;
    }
`;

export const SummaryValue = styled.p`
    margin: 0;
    color: #94a3b8;
    font-family: Roboto, sans-serif;
    font-size: 24px;
    font-weight: 500;
    line-height: 32px;

    @media (max-width: 600px) {
        font-size: 16px;
    }
`;

export const LastUpdated = styled.p`
    color: #cbd5e1;
    font-family: Roboto, sans-serif;
    font-size: 18px;
    line-height: 24px;

    @media (max-width: 600px) {
        font-size: 12px;
    }
`;

export const CenteredRow = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    width: 100%;
    margin-top: 64px;
`;

export const DistrictSection = styled.section`
    width: 100%;
    margin-top: 64px;
`;

export const DistrictHeading = styled.h2`
    color: #f8fafc;
    font-family: Roboto, sans-serif;
    font-size: 32px;
    font-weight: 500;
    line-height: 48px;

    &[data-category='confirmed'] { color: #ff073a; }
    &[data-category='active'] { color: #007bff; }
    &[data-category='recovered'] { color: #28a745; }
    &[data-category='deceased'] { color: #6c757d; }
`;

export const ChartsSection = styled.section`
    width: 100%;
    margin-top: 40px;
`;
