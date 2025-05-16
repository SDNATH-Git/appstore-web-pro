import React from 'react';
import Banner from '../Banner/Banner';
import TrendingApps from '../TrendingApps';
import CategoryApps from '../CategoryApps';
import TopDownload from '../TopDownload';



const Home = () => {
    return (
        <div>
            <Banner></Banner>
            <TrendingApps></TrendingApps>
            <CategoryApps></CategoryApps>
            <TopDownload></TopDownload>


        </div>
    );
};

export default Home;