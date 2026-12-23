import type { JSX } from 'react';
import { Link } from 'react-router-dom';
import { BiChevronRightSquare } from 'react-icons/bi';
import { useCovidContext } from '../../context/CovidContext.ts';
import {
    ResultCode,
    ResultIcon,
    ResultLink,
    ResultName,
    ResultRow,
    ResultsList,
} from './styledComponent.ts';

const SearchResult = (): JSX.Element => {
    const { searchInput, statesList } = useCovidContext();
    const matchingStates = statesList.filter(state =>
        state.state_name.toLowerCase().includes(searchInput.trim().toLowerCase()),
    );

    return (
        <ResultsList data-testid="searchResultsUnorderedList">
            {matchingStates.map(state => (
                <ResultRow key={state.state_code}>
                    <ResultLink as={Link} to={`/state/${state.state_code}`}>
                        <ResultName>{state.state_name}</ResultName>
                        <ResultCode>
                            {state.state_code}
                            <ResultIcon as={BiChevronRightSquare} aria-hidden="true" />
                        </ResultCode>
                    </ResultLink>
                </ResultRow>
            ))}
        </ResultsList>
    );
};

export default SearchResult