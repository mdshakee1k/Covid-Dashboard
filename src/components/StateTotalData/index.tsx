import type { JSX } from 'react';
import { useCovidContext } from '../../context/CovidContext.ts';
import type { CovidMetric } from '../../context/CovidContext.ts';
import {
    CategoryButton,
    StatImage,
    StatTitle,
    StatValue,
    StatsList,
} from './styledComponent.ts';

type StateStat = {
    category: CovidMetric;
    label: string;
    value: number;
    image: string;
};

const StateTotalData = (): JSX.Element => {
    const {
        covidData,
        selectedCategory,
        selectedStateCode,
        setSelectedCategory,
    } = useCovidContext();
    const total = covidData[selectedStateCode]?.total;

    if (!total) {
        return <p>State totals are unavailable.</p>;
    }

    const confirmed = total.confirmed ?? 0;
    const recovered = total.recovered ?? 0;
    const deceased = total.deceased ?? 0;

    const stats: StateStat[] = [
        {
            category: 'confirmed',
            label: 'Confirmed',
            value: confirmed,
            image:
                'https://res.cloudinary.com/dzfr8ujso/image/upload/v1650906699/check-mark_1_o3kbj1.png',
        },
        {
            category: 'active',
            label: 'Active',
            value: Math.max(confirmed - recovered - deceased, 0),
            image:
                'https://res.cloudinary.com/dzfr8ujso/image/upload/v1650906741/protection_1_re7mxu.png',
        },
        {
            category: 'recovered',
            label: 'Recovered',
            value: recovered,
            image:
                'https://res.cloudinary.com/dzfr8ujso/image/upload/v1650906752/recovered_1_kpsqyj.png',
        },
        {
            category: 'deceased',
            label: 'Deceased',
            value: deceased,
            image:
                'https://res.cloudinary.com/dzfr8ujso/image/upload/v1650906686/breathing_1_dkacsd.png',
        },
    ];

    return (
        <StatsList>
            {stats.map(stat => (
                <li key={stat.category}>
                    <CategoryButton
                        type="button"
                        data-category={stat.category}
                        data-selected={selectedCategory === stat.category}
                        onClick={() => setSelectedCategory(stat.category)}
                    >
                        <StatTitle>{stat.label}</StatTitle>
                        <StatImage src={stat.image} alt="" />
                        <StatValue>{stat.value.toLocaleString('en-IN')}</StatValue>
                    </CategoryButton>
                </li>
            ))}
        </StatsList>
    );
};

export default StateTotalData;
