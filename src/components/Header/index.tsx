import type { JSX } from 'react';
import {
    BrandLink,
    HeaderContainer,
    HeaderHeading,
    HeaderItems,
    IndiaText,
    NavMenu,
    NavMenuItem,
} from './styledComponent.ts';

const Header = (): JSX.Element => (
    <HeaderContainer>
        <HeaderItems>
            <BrandLink to="/">
                <HeaderHeading>
                    COVID19
                    <IndiaText>INDIA</IndiaText>
                </HeaderHeading>
            </BrandLink>
            <NavMenu>
                <li>
                    <NavMenuItem to="/" end>
                        Home
                    </NavMenuItem>
                </li>
                <li>
                    <NavMenuItem to="/about">
                        About
                    </NavMenuItem>
                </li>
            </NavMenu>
        </HeaderItems>
    </HeaderContainer>
);

export default Header