import React, { useState, useCallback } from 'react';
import { AdCreativeStyle, AdFormat } from '../types';
import { CREATIVE_STYLES, AD_FORMATS } from '../constants';
import Button from './Button';

interface InputFormProps {
    imageFile: File | null;
    setImageFile: (file: File | null) => void;
    creativeStyle: AdCreativeStyle;
    setCreativeStyle: (style: AdCreativeStyle) => void;
    adFormat: AdFormat;
    setAdFormat: (format: AdFormat) => void;
    onGenerate: () => void;
    isLoading: boolean;
}

const InputForm: React.FC<InputFormProps> = ({
    imageFile,
    setImageFile,
    creativeStyle,
    setCreativeStyle,
    adFormat,
    setAdFormat,
    onGenerate,
    isLoading,
}) => {
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const [isDragging, setIsDragging] = useState(false);

    const handleFileChange = (file: File | null) => {
        if (file && file.type.startsWith('image/')) {
            setImageFile(file);
            if (previewUrl) {
                URL.revokeObjectURL(previewUrl);
            }
            setPreviewUrl(URL.createObjectURL(file));
        } else {
            setImageFile(null);
            if (previewUrl) {
                URL.revokeObjectURL(previewUrl);
            }
            setPreviewUrl(null);
        }
    };

    const onFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        handleFileChange(e.target.files ? e.target.files[0] : null);
    };
    
    const onDragOver = (e: React.DragEvent<HTMLLabelElement>) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const onDragLeave = (e: React.DragEvent<HTMLLabelElement>) => {
        e.preventDefault();
        setIsDragging(false);
    };

    const onDrop = (e: React.DragEvent<HTMLLabelElement>) => {
        e.preventDefault();
        setIsDragging(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            handleFileChange(e.dataTransfer.files[0]);
        }
    };

    const clearImage = () => {
        handleFileChange(null);
    }

    return (
        <div className="flex flex-col gap-6 p-6 border-2 border-black bg-white rounded-lg shadow-[8px_8px_0px_#B9C0DA]">
            <div>
                <label htmlFor="file-upload" className="text-lg font-bold mb-2 block">
                    1. Upload Product Image
                </label>
                {previewUrl && imageFile ? (
                     <div className="relative group">
                        <img src={previewUrl} alt="Product preview" className="w-full rounded-md border-2 border-black" />
                        <button 
                            onClick={clearImage}
                            className="absolute top-2 right-2 bg-black bg-opacity-70 text-white rounded-full w-8 h-8 flex items-center justify-center font-extrabold text-lg opacity-0 group-hover:opacity-100 transition-opacity"
                            aria-label="Remove image"
                        >
                            &times;
                        </button>
                    </div>
                ) : (
                    <div className="flex items-center justify-center w-full">
                         <label 
                            htmlFor="file-upload" 
                            className={`flex flex-col items-center justify-center w-full h-48 border-4 border-black border-dashed rounded-lg cursor-pointer bg-brand-light hover:bg-brand-periwinkle transition-colors ${isDragging ? 'border-brand-teal' : ''}`}
                            onDragOver={onDragOver}
                            onDragLeave={onDragLeave}
                            onDrop={onDrop}
                         >
                            <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                <svg className="w-10 h-10 mb-3 text-brand-muted-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"></path></svg>
                                <p className="mb-2 text-sm text-brand-dark"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                                <p className="text-xs text-brand-muted-blue">PNG, JPG, or WEBP</p>
                            </div>
                            <input id="file-upload" type="file" className="hidden" accept="image/png, image/jpeg, image/webp" onChange={onFileSelect} />
                        </label>
                    </div> 
                )}
            </div>

            <div>
                <h3 className="text-lg font-bold mb-2">2. Choose Creative Style</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {CREATIVE_STYLES.map((style) => (
                        <button
                            key={style}
                            onClick={() => setCreativeStyle(style)}
                            className={`p-3 border-2 border-black rounded-md font-semibold text-center transition-all duration-150 ${
                                creativeStyle === style
                                    ? 'bg-brand-teal text-black shadow-[4px_4px_0px_#000]'
                                    : 'bg-white hover:bg-brand-light'
                            }`}
                        >
                            {style}
                        </button>
                    ))}
                </div>
            </div>

            <div>
                <h3 className="text-lg font-bold mb-2">3. Select Ad Format</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {AD_FORMATS.map((format) => (
                        <button
                            key={format}
                            onClick={() => setAdFormat(format)}
                            className={`p-3 border-2 border-black rounded-md font-semibold text-center transition-all duration-150 ${
                                adFormat === format
                                    ? 'bg-brand-mauve text-white shadow-[4px_4px_0px_#000]'
                                    : 'bg-white hover:bg-brand-light'
                            }`}
                        >
                            {format}
                        </button>
                    ))}
                </div>
            </div>
            
            <Button onClick={onGenerate} disabled={isLoading || !imageFile} className="w-full text-2xl py-4 bg-yellow-400">
                {isLoading ? 'Generating...' : '✨ Generate Ad'}
            </Button>
        </div>
    );
};

export default InputForm;