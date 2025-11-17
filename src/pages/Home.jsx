import HeroSlider from '@/components/home/HeroSlider';
import Services from '@/components/home/Services';
import React from 'react';

const Home = () => {
    return (
        <>
            <HeroSlider />
            <div className="max-w-7xl w-full mx-auto px-5 lg:px-2 py-16">
                <Services />
            </div>
        </>
    );
}

export default Home;
