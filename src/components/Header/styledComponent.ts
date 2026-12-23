import { Link, NavLink } from 'react-router-dom';
import styled from 'styled-components';

export const HeaderContainer = styled.header`
    display: flex;
    justify-content: center;
    align-items: center;
    background-color: #1e1e30;
    height: 80px;
    padding: 20px;
    width: 100%;
    position: sticky;
    top: 0;
    z-index: 1000;
`;

export const HeaderItems = styled.nav`
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 85%;
    max-width: 1110px;
    padding: 5px 0;
    position: relative;
`;

export const BrandLink = styled(Link)`
    color: inherit;
    text-decoration: none;
`;

export const HeaderHeading = styled.h1`
    margin: 0;
    font-family: 'Bree Serif', serif;
    font-style: normal;
    font-weight: 400;
    font-size: 16px;
    line-height: 24px;
    color: #ffffff;
    cursor: pointer;

    @media screen and (min-width: 768px) {
        margin-left: 100px;
        font-size: 20px;
    }
`;

export const IndiaText = styled.span`
    color: #007bff;
`;

export const NavMenu = styled.ul`
    display: flex;
    justify-content: center;
    align-items: center;
    list-style: none;
    padding: 0;
    margin: 0;
    gap: 8px;

    @media screen and (min-width: 768px) {
        margin-right: 100px;
    }
`;

export const NavMenuItem = styled(NavLink)`
    display: block;
    width: auto;
    padding: 12px 15px;
    cursor: pointer;
    background: transparent;
    border: 0;
    color: #f8fafc;
    font-family: Roboto, sans-serif;
    font-style: normal;
    font-weight: 500;
    font-size: 16px;
    line-height: 24px;
    text-decoration: none;
    text-align: center;
    white-space: nowrap;
    border-radius: 4px;

    &.active {
        color: #007bff;
    }

    &:focus-visible {
        outline: 2px solid #007bff;
        outline-offset: 2px;
    }

    @media screen and (min-width: 768px) {
        font-size: 18px;
    }
`;