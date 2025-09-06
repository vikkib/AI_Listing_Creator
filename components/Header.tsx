
import React from 'react';

const Header: React.FC = () => {
    return (
        <header className="bg-brand-light p-6 border-b-4 border-black">
            <div className="container mx-auto">
                <h1 className="text-3xl md:text-5xl font-extrabold text-black tracking-tighter">
                    AI Listing <span className="text-brand-teal">Creator</span>
                </h1>
                <p className="text-lg text-brand-dark mt-1">Generate Scenes & Copy That Sell</p>
            </div>
        </header>
    );
};

export default Header;