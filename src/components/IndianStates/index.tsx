import type { JSX } from 'react';
import { Link } from 'react-router-dom';
import { useCovidContext } from '../../context/CovidContext.ts';
import {
    StateNameLink,
    StateRow,
    StateStatsContainer,
    StateValue,
} from './styledComponent.ts';

const IndianStates = (): JSX.Element => {
    const { covidData, searchInput, sortOrder, statesList } = useCovidContext();
    const filteredStates = statesList.filter(state =>
        state.state_name.toLowerCase().includes(searchInput.trim().toLowerCase()),
    );
    const sortedStates =
        sortOrder === null
            ? filteredStates
            : [...filteredStates].sort((first, second) =>
                  sortOrder === 'ascending'
                      ? first.state_name.localeCompare(second.state_name)
                      : second.state_name.localeCompare(first.state_name),
              );

    if (sortedStates.length === 0) {
        return <p>No states match your search.</p>;
    }

    return (
        <StateStatsContainer>
            {sortedStates.map(state => {
                const total = covidData[state.state_code]?.total;
                const confirmed = total?.confirmed ?? 0;
                const recovered = total?.recovered ?? 0;
                const deceased = total?.deceased ?? 0;
                const active = Math.max(
                    confirmed - recovered - deceased - (total?.other ?? 0),
                    0,
                );
                const population = covidData[state.state_code]?.meta?.population ?? 0;

                return (
                    <StateRow key={state.state_code}>
                        <StateNameLink as={Link} to={`/state/${state.state_code}`}>
                            {state.state_name}
                        </StateNameLink>
                        <StateValue data-category="confirmed">
                            {confirmed.toLocaleString('en-IN')}
                        </StateValue>
                        <StateValue data-category="active">
                            {active.toLocaleString('en-IN')}
                        </StateValue>
                        <StateValue data-category="recovered">
                            {recovered.toLocaleString('en-IN')}
                        </StateValue>
                        <StateValue data-category="deceased">
                            {deceased.toLocaleString('en-IN')}
                        </StateValue>
                        <StateValue data-category="population">
                            {population.toLocaleString('en-IN')}
                        </StateValue>
                    </StateRow>
                );
            })}
        </StateStatsContainer>
    );
};

export default IndianStates;