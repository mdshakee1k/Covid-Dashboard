import type { JSX } from 'react';
import { useCovidContext } from '../../context/CovidContext.ts';
import { Fact, FactsContainer } from './styledComponent.ts';

const FactsList = (): JSX.Element => {
    const { aboutData } = useCovidContext();

    return (
        <FactsContainer>
            {aboutData?.factoids.map(fact => <Fact key={fact.id}>{fact.banner}</Fact>)}
        </FactsContainer>
    );
};

export default FactsList