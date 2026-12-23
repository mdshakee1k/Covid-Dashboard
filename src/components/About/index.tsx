import type { JSX } from 'react';
import { useCovidContext } from '../../context/CovidContext.ts';
import FactsList from '../FactsList';
import FaqsList from '../FaqsList';
import Footer from '../Footer';
import {
    AboutContainer,
    AboutDescription,
    AboutTitle,
    AboutVaccineTitle,
    ContentArea,
    MainContainer,
} from './styledComponent.ts';
import Header from '../Header';

const About = (): JSX.Element => {
    const { aboutError, isAboutLoading } = useCovidContext();

    return (
        <MainContainer>
            <Header />
            <AboutContainer>
                <AboutTitle>About</AboutTitle>
                <AboutDescription>Last update on March 28, 2021.</AboutDescription>
                <AboutVaccineTitle>
                    COVID-19 vaccines be ready for distribution
                </AboutVaccineTitle>
                <ContentArea>
                    {isAboutLoading ? (
                        <p role="status">Loading...</p>
                    ) : aboutError ? (
                        <p role="alert">{aboutError}</p>
                    ) : (
                        <>
                            <FaqsList />
                            <AboutVaccineTitle>Facts</AboutVaccineTitle>
                            <FactsList />
                        </>
                    )}
                </ContentArea>
            </AboutContainer>
            <Footer />
        </MainContainer>
    );
};

export default About;