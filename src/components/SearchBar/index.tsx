import type { ChangeEvent, JSX } from 'react';
import { BsSearch } from 'react-icons/bs';
import { useCovidContext } from '../../context/CovidContext.ts';
import { SearchIcon, SearchInput, SearchInputContainer } from './styledComponent.ts';

const SearchBar = (): JSX.Element => {
    const { searchInput, setSearchInput } = useCovidContext();

    const onChangeSearch = (event: ChangeEvent<HTMLInputElement>): void => {
        setSearchInput(event.currentTarget.value);
    };

    return (
        <SearchInputContainer>
            <SearchIcon as={BsSearch} aria-hidden="true" />
            <SearchInput
                type="search"
                placeholder="Search the state"
                value={searchInput}
                onChange={onChangeSearch}
                aria-label="Search states"
            />
        </SearchInputContainer>
    );
};

export default SearchBar