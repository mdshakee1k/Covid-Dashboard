import styled from 'styled-components';

export const CounterWrapper = styled.div`
    display: flex;
    align-items: center;
    gap: 12px;
`;

export const CounterButton = styled.button`
    min-width: 40px;
    min-height: 40px;
    color: #f8fafc;
    background: #1e1e30;
    border: 1px solid #475569;
    border-radius: 6px;
    cursor: pointer;
`;

export const CounterValue = styled.output`
    min-width: 32px;
    color: #f8fafc;
    text-align: center;
`;