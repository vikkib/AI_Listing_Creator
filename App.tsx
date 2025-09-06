import React, { useState, useCallback } from 'react';
import { AdCreativeStyle, AdFormat, AdMockup } from './types';
import { CREATIVE_STYLES, AD_FORMATS } from './constants';
import { generateAdMockup } from './services/geminiService';
import Header from './components/Header';
import InputForm from './components/InputForm';
import AdMockupDisplay from './components/AdMockup';
import Loader from './components/Loader';

const App: React.FC = () => {
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [creativeStyle, setCreativeStyle] = useState<AdCreativeStyle>(CREATIVE_STYLES[0]);
    const [adFormat, setAdFormat] = useState<AdFormat>(AD_FORMATS[0]);
    const [adMockup, setAdMockup] = useState<AdMockup | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const handleGenerate = useCallback(async () => {
        if (!imageFile) {
            setError('Please select an image file.');
            return;
        }
        setError(null);
        setIsLoading(true);
        setAdMockup(null);

        try {
            const mockup = await generateAdMockup(imageFile, creativeStyle, adFormat);
            setAdMockup(mockup);
        } catch (err) {
            console.error(err);
            setError('Failed to generate ad. Please try a different image or prompt.');
        } finally {
            setIsLoading(false);
        }
    }, [imageFile, creativeStyle, adFormat]);

    const handleStartOver = useCallback(() => {
        setImageFile(null);
        setAdMockup(null);
        setError(null);
        setIsLoading(false);
        setCreativeStyle(CREATIVE_STYLES[0]);
        setAdFormat(AD_FORMATS[0]);
    }, []);

    return (
        <div className="bg-brand-light min-h-screen font-sans text-brand-dark">
            <Header />
            <main className="container mx-auto p-4 md:p-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                    <div className="flex flex-col gap-8">
                        <InputForm
                            imageFile={imageFile}
                            setImageFile={setImageFile}
                            creativeStyle={creativeStyle}
                            setCreativeStyle={setCreativeStyle}
                            adFormat={adFormat}
                            setAdFormat={setAdFormat}
                            onGenerate={handleGenerate}
                            isLoading={isLoading}
                        />
                         {error && (
                            <div className="border-2 border-red-500 bg-red-100 text-red-700 p-4 rounded-lg text-center font-bold">
                                {error}
                            </div>
                        )}
                    </div>

                    <div className="w-full">
                        {isLoading && <Loader />}
                        {adMockup && !isLoading && (
                            <AdMockupDisplay 
                                adMockup={adMockup} 
                                onReroll={handleGenerate}
                                onStartOver={handleStartOver}
                            />
                        )}
                        {!adMockup && !isLoading && (
                            <div className="flex items-center justify-center bg-brand-periwinkle border-2 border-black rounded-lg aspect-square p-8 shadow-[8px_8px_0px_#000]">
                                <p className="text-2xl text-center text-black font-bold">Your generated ad mockup will appear here.</p>
                            </div>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
};

export default App;