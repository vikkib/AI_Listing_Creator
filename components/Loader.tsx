
import React from 'react';

const Loader: React.FC = () => {
    return (
        <div className="flex flex-col items-center justify-center bg-white border-2 border-black rounded-lg aspect-[3/4] p-8 shadow-[8px_8px_0px_#000]">
            <div className="w-16 h-16 border-8 border-brand-teal border-dashed rounded-full animate-spin border-t-transparent"></div>
            <p className="text-2xl font-bold mt-6 text-center">Generating your ad...</p>
            <p className="text-brand-dark mt-2 text-center">The AI is getting creative. This may take a moment.</p>
        </div>
    );
};

export default Loader;
