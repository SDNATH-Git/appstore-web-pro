import React from 'react';
import Banner from '../Banner/Banner';
import TrendingApps from '../TrendingApps';
import CategoryApps from '../CategoryApps';



const Home = () => {
    return (
        <div>
            <Banner></Banner>
            <TrendingApps></TrendingApps>
            <CategoryApps></CategoryApps>


        </div>
    );
};

export default Home;