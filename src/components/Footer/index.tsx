import {VscGithubAlt} from 'react-icons/vsc'
import {FiInstagram} from 'react-icons/fi'
import {FaTwitter} from 'react-icons/fa'
import type { JSX } from 'react';
import {
    FooterContainer,
    FooterDescription,
    FooterHeading,
    FooterIcon,
    FooterIcons,
    IndiaText,
} from './styledComponent.ts';

const Footer = (): JSX.Element => (
    <FooterContainer>
        <FooterHeading>
            COVID19
            <IndiaText>INDIA</IndiaText>
        </FooterHeading>

        <FooterDescription>
            we stand with everyone fighting on the front lines
        </FooterDescription>
        <FooterIcons>
            <FooterIcon as={VscGithubAlt} aria-label="GitHub" />
            <FooterIcon as={FiInstagram} aria-label="Instagram" />
            <FooterIcon as={FaTwitter} aria-label="Twitter" />
        </FooterIcons>
    </FooterContainer>
)

export default Footer