import { useEffect, useState } from 'react';
import type { JSX } from 'react';
import {
    Bar,
    BarChart,
    CartesianGrid,
    Legend,
    Line,
    LineChart,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from 'recharts';
import { useCovidContext } from '../../context/CovidContext.ts';
import type { CovidMetric } from '../../context/CovidContext.ts';
import {
    ChartPanel,
    ChartTitle,
    ChartsContainer,
    ChartsGrid,
} from './styledComponent.ts';

type TimelineTotals = Partial<Record<CovidMetric, number>>;

type TimelineResponse = Record<
    string,
    {
        dates?: Record<string, { total?: TimelineTotals }>;
    }
>;

type TimelinePoint = {
    date: string;
    confirmed: number;
    active: number;
    recovered: number;
    deceased: number;
    tested: number;
};

const metrics: CovidMetric[] = ['confirmed', 'active', 'recovered', 'deceased', 'tested'];

const metricColors: Record<CovidMetric, string> = {
    confirmed: '#FF073A',
    active: '#007BFF',
    recovered: '#27A243',
    deceased: '#6C757D',
    tested: '#9673B9',
};

const ChartsData = (): JSX.Element => {
    const { selectedCategory, selectedStateCode, statesList } = useCovidContext();
    const [chartData, setChartData] = useState<TimelinePoint[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        let isActive = true;

        const getChartData = async (): Promise<void> => {
            setIsLoading(true);
            setError(null);

            try {
                const response = await fetch('https://apis.ccbp.in/covid19-timelines-data', {
                    method: 'GET',
                });

                if (!response.ok) {
                    throw new Error(`Failed to load timeline data (${response.status}).`);
                }

                const data: TimelineResponse = await response.json();
                const dates = data[selectedStateCode]?.dates;

                if (!dates) {
                    throw new Error(`No timeline data available for ${selectedStateCode}.`);
                }

                const timeline = Object.entries(dates).map(([date, day]): TimelinePoint => {
                    const totals = day.total ?? {};
                    const confirmed = totals.confirmed ?? 0;
                    const recovered = totals.recovered ?? 0;
                    const deceased = totals.deceased ?? 0;

                    return {
                        date,
                        confirmed,
                        active: Math.max(confirmed - recovered - deceased, 0),
                        recovered,
                        deceased,
                        tested: totals.tested ?? 0,
                    };
                });

                if (isActive) {
                    setChartData(timeline);
                }
            } catch (cause: unknown) {
                if (isActive) {
                    setError(
                        cause instanceof Error
                            ? cause.message
                            : 'Failed to load timeline data.',
                    );
                }
            } finally {
                if (isActive) {
                    setIsLoading(false);
                }
            }
        };

        void getChartData();

        return () => {
            isActive = false;
        };
    }, [selectedStateCode]);

    const selectedState =
        statesList.find(state => state.state_code === selectedStateCode)?.state_name ??
        selectedStateCode;

    return (
        <ChartsContainer>
            {isLoading ? (
                <p role="status">Loading timeline data...</p>
            ) : error ? (
                <p role="alert">{error}</p>
            ) : (
                <>
                    <ChartTitle>{selectedState} COVID-19 trends</ChartTitle>
                    <ChartsGrid>
                        <ChartPanel data-metric={selectedCategory}>
                            <ChartTitle>Recent {selectedCategory} cases</ChartTitle>
                            <ResponsiveContainer width="100%" height={360}>
                                <BarChart data={chartData.slice(-10)} barSize={32}>
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="date" />
                                    <YAxis />
                                    <Tooltip />
                                    <Legend />
                                    <Bar
                                        dataKey={selectedCategory}
                                        fill={metricColors[selectedCategory]}
                                    />
                                </BarChart>
                            </ResponsiveContainer>
                        </ChartPanel>
                        <ChartPanel data-metric="deceased">
                            <ChartTitle>Spread trends</ChartTitle>
                            <ResponsiveContainer width="100%" height={360}>
                                <LineChart data={chartData}>
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="date" />
                                    <YAxis />
                                    <Tooltip />
                                    <Legend />
                                    {metrics.map(metric => (
                                        <Line
                                            key={metric}
                                            type="monotone"
                                            dataKey={metric}
                                            stroke={metricColors[metric]}
                                            dot={false}
                                        />
                                    ))}
                                </LineChart>
                            </ResponsiveContainer>
                        </ChartPanel>
                    </ChartsGrid>
                </>
            )}
        </ChartsContainer>
    );
};

export default ChartsData;
