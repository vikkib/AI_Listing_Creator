import React from 'react';
import { AdMockup, AdFormat } from '../types';
import Button from './Button';

interface AdMockupDisplayProps {
    adMockup: AdMockup;
    onReroll: () => void;
    onStartOver: () => void;
}

const AdMockupDisplay: React.FC<AdMockupDisplayProps> = ({ adMockup, onReroll, onStartOver }) => {
    const getAspectRatioClass = (format: AdFormat) => {
        switch (format) {
            case AdFormat.ETSY_LISTING:
                return 'aspect-[5/4]';
            case AdFormat.EBAY_LISTING:
            case AdFormat.INSTAGRAM_POST:
                return 'aspect-square';
            case AdFormat.PINTEREST_PIN:
                return 'aspect-[2/3]';
            default:
                return 'aspect-square';
        }
    };

    const imageContainerClasses = getAspectRatioClass(adMockup.format);
    const textContainerClasses = adMockup.format === AdFormat.EBAY_LISTING || adMockup.format === AdFormat.INSTAGRAM_POST ? 'p-4' : 'p-6';

    return (
        <div className="flex flex-col gap-4">
            <div className="w-full bg-white border-4 border-black rounded-lg overflow-hidden shadow-[8px_8px_0px_#000]">
                {/* Image container now correctly handles the aspect ratio */}
                <div className={`w-full ${imageContainerClasses}`}>
                    <img src={adMockup.imageUrl} alt="Generated ad creative" className="w-full h-full object-cover" />
                </div>
                {/* Text container is now separate, allowing the component to grow vertically */}
                <div className={`bg-white border-t-4 border-black ${textContainerClasses}`}>
                    {adMockup.productName && (
                        <p className="text-sm font-semibold uppercase tracking-widest text-brand-muted-blue mb-1">{adMockup.productName}</p>
                    )}
                    <h2 className="text-xl md:text-2xl font-bold text-black">{adMockup.headline}</h2>
                    <p className="text-md md:text-lg mt-2 text-brand-dark">{adMockup.body}</p>
                    {adMockup.cta && (
                        <div className="mt-4">
                            <span className="inline-block bg-brand-teal text-black font-bold py-2 px-5 border-2 border-black rounded-md shadow-[4px_4px_0px_#000]">
                                {adMockup.cta}
                            </span>
                        </div>
                    )}
                </div>
            </div>
            <div className="flex flex-col gap-4">
                 <a
                    href={adMockup.imageUrl}
                    download={`ad_mockup_${Date.now()}.png`}
                    className="w-full"
                >
                    <Button className="w-full bg-green-400">Download Image</Button>
                </a>
                <div className="grid grid-cols-2 gap-4">
                    <Button onClick={onReroll} className="w-full bg-brand-periwinkle">Reroll</Button>
                    <Button onClick={onStartOver} className="w-full bg-white">Start Over</Button>
                </div>
            </div>
        </div>
    );
};

export default AdMockupDisplay;