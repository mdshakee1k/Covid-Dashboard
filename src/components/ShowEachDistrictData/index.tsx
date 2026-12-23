import type { JSX } from 'react';
import { useCovidContext } from '../../context/CovidContext.ts';
import type { CovidMetric } from '../../context/CovidContext.ts';
import {
    DistrictName,
    DistrictNumber,
    DistrictRow,
    DistrictsContainer,
} from './styledComponent.ts';

const ShowEachDistrictData = (): JSX.Element => {
    const { covidData, selectedCategory, selectedStateCode } = useCovidContext();
    const districts = covidData[selectedStateCode]?.districts;

    if (!districts) {
        return <p>District data is unavailable.</p>;
    }

    const districtData = Object.entries(districts)
        .map(([name, district]) => {
            const total = district.total ?? {};
            const confirmed = total.confirmed ?? 0;
            const recovered = total.recovered ?? 0;
            const deceased = total.deceased ?? 0;
            const value =
                selectedCategory === 'active'
                    ? Math.max(confirmed - recovered - deceased, 0)
                    : (total[selectedCategory as Exclude<CovidMetric, 'active'>] ?? 0);

            return { name, value };
        })
        .sort((first, second) => second.value - first.value);

    return (
        <DistrictsContainer data-testid="topDistrictsUnorderedList">
            {districtData.map((district, index) => (
                <DistrictRow key={district.name}>
                    <DistrictNumber>{index + 1}</DistrictNumber>
                    <DistrictName>{district.name}</DistrictName>
                    <DistrictNumber>{district.value.toLocaleString('en-IN')}</DistrictNumber>
                </DistrictRow>
            ))}
        </DistrictsContainer>
    );
};

export default ShowEachDistrictData;
