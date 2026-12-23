import type { JSX } from 'react';
import { useCovidContext } from '../../context/CovidContext.ts';
import {
    StatCard,
    StatIcon,
    StatType,
    StatValue,
    StatsContainer,
} from './styledComponent.ts';

const IndiaStats = (): JSX.Element => {
    const { covidData, statesList } = useCovidContext();
    const totals = statesList.reduce(
        (sum, state) => {
            const stateTotals = covidData[state.state_code]?.total;
            sum.confirmed += stateTotals?.confirmed ?? 0;
            sum.recovered += stateTotals?.recovered ?? 0;
            sum.deceased += stateTotals?.deceased ?? 0;
            return sum;
        },
        { confirmed: 0, recovered: 0, deceased: 0 },
    );
    const activeCases = Math.max(totals.confirmed - totals.recovered - totals.deceased, 0);

    const stats = [
        {
            name: 'Confirmed',
            value: totals.confirmed,
            category: 'confirmed',
            testId: 'countryWideConfirmedCases',
            image:
                'https://res.cloudinary.com/dvmp5vgbm/image/upload/v1654438432/Covid19%20Dashboard/check-mark_1_odg0vn.png',
        },
        {
            name: 'Active',
            value: activeCases,
            category: 'active',
            testId: 'countryWideActiveCases',
            image:
                'https://res.cloudinary.com/dvmp5vgbm/image/upload/v1654438417/Covid19%20Dashboard/protection_1_zjqmhw.png',
        },
        {
            name: 'Recovered',
            value: totals.recovered,
            category: 'recovered',
            testId: 'countryWideRecoveredCases',
            image:
                'https://res.cloudinary.com/dvmp5vgbm/image/upload/v1654438418/Covid19%20Dashboard/recovered_1_qmgv0f.png',
        },
        {
            name: 'Deceased',
            value: totals.deceased,
            category: 'deceased',
            testId: 'countryWideDeceasedCases',
            image:
                'https://res.cloudinary.com/dvmp5vgbm/image/upload/v1654438420/Covid19%20Dashboard/breathing_1_ctu4mw.png',
        },
    ];

    return (
        <StatsContainer>
            {stats.map(stat => (
                <StatCard key={stat.category} data-category={stat.category} data-testid={stat.testId}>
                    <StatType data-category={stat.category}>{stat.name}</StatType>
                    <StatIcon src={stat.image} alt="" />
                    <StatValue data-category={stat.category}>
                        {stat.value.toLocaleString('en-IN')}
                    </StatValue>
                </StatCard>
            ))}
        </StatsContainer>
    );
};

export default IndiaStats