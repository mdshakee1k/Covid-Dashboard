import { useEffect } from 'react';
import type { JSX } from 'react';
import { useParams } from 'react-router-dom';
import { useCovidContext } from '../../context/CovidContext.ts';
import Header from '../Header';
import ChartsData from '../ChartsData';
import ShowEachDistrictData from '../ShowEachDistrictData';
import StateTotalData from '../StateTotalData';
import Footer from '../Footer';
import {
    ChartsSection,
    CenteredRow,
    DistrictHeading,
    DistrictSection,
    LastUpdated,
    StateDetails,
    StateName,
    StateNameRow,
    StatePage,
    SummaryLabel,
    SummaryValue,
    TestedSummary,
} from './styledComponents.ts';

const StateWiseCases = (): JSX.Element => {
    const { stateCode: routeStateCode } = useParams<{ stateCode: string }>();
    const {
        covidData,
        error,
        isLoading,
        selectedCategory,
        setSelectedStateCode,
        statesList,
    } = useCovidContext();
    const stateCode = routeStateCode?.toUpperCase() ?? '';
    const state = covidData[stateCode];
    const stateName =
        statesList.find(item => item.state_code === stateCode)?.state_name ?? stateCode;
    const tested = state?.total?.tested ?? 0;
    const lastUpdated = state?.meta?.last_updated;

    useEffect(() => {
        if (stateCode) {
            setSelectedStateCode(stateCode);
        }
    }, [setSelectedStateCode, stateCode]);

    return (
        <StatePage>
            <Header />
            <StateDetails>
                {isLoading ? (
                    <p role="status">Loading state data...</p>
                ) : error ? (
                    <p role="alert">{error}</p>
                ) : !state ? (
                    <p role="alert">No data is available for this state.</p>
                ) : (
                    <>
                        <StateNameRow>
                            <StateName>{stateName}</StateName>
                            <TestedSummary>
                                <SummaryLabel>Tested</SummaryLabel>
                                <SummaryValue>{tested.toLocaleString('en-IN')}</SummaryValue>
                            </TestedSummary>
                        </StateNameRow>
                        {lastUpdated && (
                            <LastUpdated>
                                Last updated on {new Date(lastUpdated).toLocaleDateString()}
                            </LastUpdated>
                        )}
                        <CenteredRow>
                            <StateTotalData />
                        </CenteredRow>
                        <DistrictSection>
                            <DistrictHeading data-category={selectedCategory}>
                                Top Districts
                            </DistrictHeading>
                            <ShowEachDistrictData />
                        </DistrictSection>
                        <ChartsSection data-testid="graphsContainer">
                            <ChartsData />
                        </ChartsSection>
                    </>
                )}
            </StateDetails>
            <Footer />
        </StatePage>
    );
};

export default StateWiseCases;
