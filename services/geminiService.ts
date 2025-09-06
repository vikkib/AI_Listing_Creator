import { GoogleGenAI, Type, Modality, Part } from "@google/genai";
import { AdCreativeStyle, AdFormat, AdMockup } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
const textModel = 'gemini-2.5-flash';
const imageEditModel = 'gemini-2.5-flash-image-preview';

// Helper to convert a File object to a Gemini-compatible Part
async function fileToGenerativePart(file: File): Promise<Part> {
    const base64EncodedDataPromise = new Promise<string>((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve((reader.result as string).split(',')[1]);
      reader.readAsDataURL(file);
    });
    return {
      inlineData: {
        data: await base64EncodedDataPromise,
        mimeType: file.type,
      },
    };
}

async function analyzeImageForProductInfo(imagePart: Part): Promise<{ productName: string; productDescription: string; }> {
    const prompt = `Analyze the provided image to identify the main product. Your task is to extract two pieces of information:
        1.  productName: The specific or likely name of the product (e.g., "Vintage Leather Armchair", "Running Shoes").
        2.  productDescription: A concise description focusing on what the product is, its key visual characteristics, and its primary function.
        Return ONLY a valid JSON object with "productName" and "productDescription" keys.`;

    const response = await ai.models.generateContent({
        model: textModel,
        contents: { parts: [imagePart, {text: prompt}] },
        config: {
            responseMimeType: 'application/json',
            responseSchema: {
                type: Type.OBJECT,
                properties: {
                    productName: { type: Type.STRING },
                    productDescription: { type: Type.STRING }
                },
                required: ['productName', 'productDescription']
            }
        }
    });

    try {
        const parsed = JSON.parse(response.text);
        if (typeof parsed.productName === 'string' && typeof parsed.productDescription === 'string') {
            return parsed;
        }
        throw new Error("Parsed JSON does not match expected format.");
    } catch (e) {
        console.error("Failed to parse product info JSON:", response.text, e);
        throw new Error("Could not extract product information from image.");
    }
}

async function generateAdCopy(productName: string, productDescription: string, style: AdCreativeStyle): Promise<{ headline: string; body: string, cta: string }> {
    const prompt = `You are a world-class advertising copywriter tasked with creating irresistible copy that triggers a buying frenzy.
        Product Name: ${productName}
        Product Description: ${productDescription}
        Creative Style: ${style}
        Your task is to generate ad copy with a tone that perfectly matches the requested creative style. The copy must be highly persuasive and compelling.
        Return ONLY a valid JSON object with the following keys:
        - headline: A powerful, attention-grabbing headline.
        - body: Short, persuasive body text (1-2 sentences) that highlights the ultimate benefit for the buyer.
        - cta: A strong, clear call to action (e.g., "Claim Yours Now", "Experience the Difference").`;

    const response = await ai.models.generateContent({
        model: textModel,
        contents: prompt,
        config: {
            responseMimeType: 'application/json',
            responseSchema: {
                type: Type.OBJECT,
                properties: {
                    headline: {
                        type: Type.STRING,
                        description: 'A powerful, attention-grabbing headline.',
                    },
                    body: {
                        type: Type.STRING,
                        description: 'Short, persuasive body text (1-2 sentences).',
                    },
                    cta: {
                        type: Type.STRING,
                        description: 'A strong, clear call to action.'
                    }
                },
                required: ['headline', 'body', 'cta'],
            },
        },
    });

    const jsonString = response.text;
    try {
        const parsed = JSON.parse(jsonString);
        if(typeof parsed.headline === 'string' && typeof parsed.body === 'string' && typeof parsed.cta === 'string'){
            return parsed;
        }
        throw new Error('Parsed JSON does not match expected format.');
    } catch (e) {
        console.error("Failed to parse JSON from Gemini:", jsonString, e);
        throw new Error("Could not generate valid ad copy.");
    }
}

async function placeProductInScene(
    productImagePart: Part, 
    productDescription: string, 
    style: AdCreativeStyle, 
    format: AdFormat
): Promise<string> {
    const prompt = `Take the product from the provided image and place it in the optimum scene to trigger a buying frenzy.
        The product to feature is: ${productDescription}. It must be the hero of the image.
        The scene's aesthetic should align with the creative style: "${style}", but the primary goal is to make the product look as desirable as possible to a potential buyer.
        The final image should be a high-quality, professional, and photorealistic advertisement suitable for a ${format}. Do not add any text, logos, or words to the image.`;

    const response = await ai.models.generateContent({
      model: imageEditModel,
      contents: {
        parts: [
          productImagePart,
          { text: prompt },
        ],
      },
      config: {
          responseModalities: [Modality.IMAGE, Modality.TEXT],
      },
    });

    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        return part.inlineData.data;
      }
    }
    
    throw new Error("Image generation failed. The model did not return an image.");
}

export const generateAdMockup = async (imageFile: File, style: AdCreativeStyle, format: AdFormat): Promise<AdMockup> => {
    // Step 1: Convert the uploaded file into a format the AI can use
    const imagePart = await fileToGenerativePart(imageFile);

    // Step 2: Get product name and description from the image
    const { productName, productDescription } = await analyzeImageForProductInfo(imagePart);

    // Step 3: Generate irresistible ad copy
    const { headline, body, cta } = await generateAdCopy(productName, productDescription, style);
    
    // Step 4: Place the product image into an optimal new scene
    const finalAdImageBase64 = await placeProductInScene(imagePart, productDescription, style, format);

    return {
        productName,
        headline,
        body,
        cta,
        imageUrl: `data:image/png;base64,${finalAdImageBase64}`,
        format,
    };
};