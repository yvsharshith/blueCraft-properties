import React from 'react';
import HeroSlider from '../components/home/HeroSlider';
import Testimonials from '../components/home/Testimonials';
import Services from '../components/home/Services';
import SearchBar from '../components/home/SearchBar';

const HomePage = () => {
    return (
        <div className="home-page">
            <HeroSlider />
            <Services />
            <div className="container py-5 d-flex justify-content-center">
                <SearchBar />
            </div>
            <Testimonials />
        </div>
    );
};

export default HomePage;
