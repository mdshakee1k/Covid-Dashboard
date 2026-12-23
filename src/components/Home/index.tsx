import type { JSX } from 'react';
import Header from '../Header';
import { useCovidContext } from '../../context/CovidContext.ts';
import { HomeContainer } from './styledComponent.ts';
import AllStatesCases from '../AllStatesCases';
import IndiaStats from '../IndiaStats';
import SearchBar from '../SearchBar';
import SearchResult from '../SearchResult';
import Footer from '../Footer';

const Home = (): JSX.Element => {
    const { error, isLoading, searchInput } = useCovidContext();

    return (
        <>
            <Header />
            <HomeContainer>
                <h1>COVID-19 India</h1>
                <SearchBar />
                {isLoading ? (
                    <p role="status">Loading state data...</p>
                ) : error ? (
                    <p role="alert">{error}</p>
                ) : searchInput.trim() ? (
                    <SearchResult />
                ) : (
                    <>
                        <IndiaStats />
                        <AllStatesCases />
                    </>
                )}
            </HomeContainer>
            <Footer />
        </>
    );
};

export default Home;
