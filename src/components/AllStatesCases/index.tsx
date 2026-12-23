import type { JSX } from 'react';
import { FcGenericSortingAsc, FcGenericSortingDesc } from 'react-icons/fc';
import { useCovidContext } from '../../context/CovidContext.ts';
import IndianStates from '../IndianStates';
import {
    Divider,
    HeaderCell,
    HeaderTitle,
    SortButton,
    SortControls,
    SortIcon,
    StatsTable,
    TableHeader,
    TableScroller,
} from './styledComponent.ts';

const AllStatesCases = (): JSX.Element => {
    const { setSortOrder } = useCovidContext();

    return (
        <StatsTable data-testid="stateWiseCovidDataTable">
            <TableScroller>
                <TableHeader>
                    <HeaderCell>
                        <HeaderTitle>States/UT</HeaderTitle>
                        <SortControls>
                            <SortButton
                                type="button"
                                aria-label="Sort states A to Z"
                                data-testid="ascendingSort"
                                onClick={() => setSortOrder('ascending')}
                            >
                                <SortIcon as={FcGenericSortingAsc} />
                            </SortButton>
                            <SortButton
                                type="button"
                                aria-label="Sort states Z to A"
                                data-testid="descendingSort"
                                onClick={() => setSortOrder('descending')}
                            >
                                <SortIcon as={FcGenericSortingDesc} />
                            </SortButton>
                        </SortControls>
                    </HeaderCell>
                    <HeaderCell><HeaderTitle>Confirmed</HeaderTitle></HeaderCell>
                    <HeaderCell><HeaderTitle>Active</HeaderTitle></HeaderCell>
                    <HeaderCell><HeaderTitle>Recovered</HeaderTitle></HeaderCell>
                    <HeaderCell><HeaderTitle>Deceased</HeaderTitle></HeaderCell>
                    <HeaderCell><HeaderTitle>Population</HeaderTitle></HeaderCell>
                </TableHeader>
                <Divider />
                <IndianStates />
            </TableScroller>
        </StatsTable>
    );
};

export default AllStatesCases;
