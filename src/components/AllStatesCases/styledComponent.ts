import styled from 'styled-components';

export const StatsTable = styled.section`
    align-self: flex-start;
    box-sizing: border-box;
    width: 80%;
    margin: 30px 0 0;
    overflow: hidden;
    background: #1e1e30;
    border: 1px solid #475569;
    border-radius: 12px;
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.16);

    @media screen and (min-width: 768px) {
        align-self: center;
        margin-top: 40px;
        
    }
`;

export const TableScroller = styled.div`
    width: 100%;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
`;

export const TableHeader = styled.div`
    display: grid;
    grid-template-columns: minmax(240px, 2fr) repeat(5, minmax(120px, 1fr));
    align-items: center;
    width: 95%;
    min-width: 840px;
    height: 72px;
`;

export const HeaderCell = styled.div`
    box-sizing: border-box;
    display: flex;
    align-items: center;
    justify-content: center;
    min-width: 0;

    &:first-child {
        justify-content: flex-start;
        padding: 0 32px;
    }
`;

export const HeaderTitle = styled.p`
    margin: 0;
    color: #f8fafc;
    font-family: Roboto, sans-serif;
    font-size: 16px;
    font-weight: 700;
    line-height: 24px;
`;

export const SortControls = styled.div`
    display: flex;
    margin-left: 20px;
`;

export const SortButton = styled.button`
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 4px;
    color: #94a3b8;
    font-size: 20px;
    background: transparent;
    border: 0;
    cursor: pointer;

    &:focus-visible {
        outline: 2px solid #007bff;
        outline-offset: 2px;
    }
`;

export const SortIcon = styled.span`
    display: inline-flex;
    width: 20px;
    height: 40px;
`;

export const Divider = styled.hr`
    box-sizing: border-box;
    width: 100%;
    min-width: 840px;
    margin: 0;
    border: 0;
    border-top: 1px solid #475569;
`;

export const StateStatsContainer = styled.ul`
    width: 100%;
    min-width: 840px;
    margin: 0;
    padding: 0;
    list-style: none;
`;

export const StateRow = styled.li`
    display: grid;
    grid-template-columns: minmax(240px, 2fr) repeat(5, minmax(120px, 1fr));
    align-items: center;
    min-height: 64px;
    color: #f8fafc;
    border-bottom: 1px solid #334155;
    font-family: Roboto, sans-serif;
    font-size: 14px;
    
`;

export const StateNameCell = styled.p`
    margin: 0;
    padding: 0 32px;
    color: #f8fafc;
    font-weight: 500;
`;

export const DataCell = styled.p`
    margin: 0;
    text-align: center;
`;
