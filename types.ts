export enum AdCreativeStyle {
    MOVING = 'Moving & Emotional',
    CYNICAL = 'Cynical & Witty',
    SALES = 'Hard-Sell & Urgent',
    MAD_MEN = 'Mad Men Era Classic',
    MINIMALIST = 'Modern & Minimalist',
    CLASSIC_HUMOR = 'Classic Humor'
}

export enum AdFormat {
    ETSY_LISTING = 'Etsy Listing (5:4)',
    EBAY_LISTING = 'eBay Listing (1:1)',
    INSTAGRAM_POST = 'Instagram Post (1:1)',
    PINTEREST_PIN = 'Pinterest Pin (2:3)',
}

export interface AdMockup {
    productName: string;
    headline: string;
    body: string;
    cta: string;
    imageUrl: string;
    format: AdFormat;
}