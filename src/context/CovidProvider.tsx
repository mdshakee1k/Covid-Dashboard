import { useEffect, useState } from 'react';
import type { JSX, PropsWithChildren } from 'react';
import type { AboutResponse, CovidData } from '../types/responseType.ts';
import { CovidContext, statesList } from './CovidContext.ts';
import type { CovidMetric, SortOrder } from './CovidContext.ts';

export const CovidProvider = ({ children }: PropsWithChildren): JSX.Element => {
    const [covidData, setCovidData] = useState<CovidData>({});
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [aboutData, setAboutData] = useState<AboutResponse | null>(null);
    const [isAboutLoading, setIsAboutLoading] = useState(true);
    const [aboutError, setAboutError] = useState<string | null>(null);
    const [searchInput, setSearchInput] = useState('');
    const [selectedStateCode, setSelectedStateCode] = useState('TT');
    const [selectedCategory, setSelectedCategory] = useState<CovidMetric>('confirmed');
    const [sortOrder, setSortOrder] = useState<SortOrder>(null);

    useEffect(() => {
        let isActive = true;

        const getCovidData = async (): Promise<void> => {
            try {
                const response = await fetch('https://apis.ccbp.in/covid19-state-wise-data', {
                    method: 'GET',
                });

                if (!response.ok) {
                    throw new Error(`Failed to load state data (${response.status}).`);
                }

                const data: CovidData = await response.json();

                if (isActive) {
                    setCovidData(data);
                }
            } catch (cause: unknown) {
                if (isActive) {
                    setError(
                        cause instanceof Error ? cause.message : 'Failed to load state data.',
                    );
                }
            } finally {
                if (isActive) {
                    setIsLoading(false);
                }
            }
        };

        void getCovidData();

        return () => {
            isActive = false;
        };
    }, []);

    useEffect(() => {
        let isActive = true;

        const getAboutData = async (): Promise<void> => {
            try {
                const response = await fetch('https://apis.ccbp.in/covid19-faqs', {
                    method: 'GET',
                });

                if (!response.ok) {
                    throw new Error(`Failed to load About data (${response.status}).`);
                }

                const data: AboutResponse = await response.json();

                if (isActive) {
                    setAboutData(data);
                }
            } catch (cause: unknown) {
                if (isActive) {
                    setAboutError(
                        cause instanceof Error ? cause.message : 'Failed to load About data.',
                    );
                }
            } finally {
                if (isActive) {
                    setIsAboutLoading(false);
                }
            }
        };

        void getAboutData();

        return () => {
            isActive = false;
        };
    }, []);

    return (
        <CovidContext.Provider
            value={{
                covidData,
                isLoading,
                error,
                aboutData,
                isAboutLoading,
                aboutError,
                searchInput,
                setSearchInput,
                selectedStateCode,
                setSelectedStateCode,
                selectedCategory,
                setSelectedCategory,
                sortOrder,
                setSortOrder,
                statesList,
            }}
        >
            {children}
        </CovidContext.Provider>
    );
};
