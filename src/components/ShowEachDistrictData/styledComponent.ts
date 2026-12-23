import styled from 'styled-components';

export const DistrictsContainer = styled.ul`
    display: flex;
    flex-wrap: wrap;
    gap: 8px 16px;
    padding: 0;
    list-style: none;
`;

export const DistrictRow = styled.li`
    display: flex;
    align-items: center;
    width: 240px;
    padding: 0 20px;
`;

export const DistrictNumber = styled.span`
    margin-right: 10px;
    color: #94a3b8;
    font-family: Roboto, sans-serif;
    font-size: 20px;
    font-weight: 500;
    line-height: 28px;
`;

export const DistrictName = styled.span`
    flex: 1;
    color: #94a3b8;
    font-family: Roboto, sans-serif;
    font-size: 16px;
    font-weight: 500;
    line-height: 19px;
`;
