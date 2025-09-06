
import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    children: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({ children, className, ...props }) => {
    return (
        <button
            {...props}
            className={`
                px-6 py-3 border-2 border-black rounded-md font-bold text-black
                shadow-[4px_4px_0px_#000] 
                hover:shadow-none hover:translate-x-1 hover:translate-y-1 
                active:shadow-none active:translate-x-1 active:translate-y-1
                transition-all duration-150 ease-in-out
                disabled:bg-gray-400 disabled:shadow-none disabled:translate-x-0 disabled:translate-y-0 disabled:cursor-not-allowed
                ${className}
            `}
        >
            {children}
        </button>
    );
};

export default Button;
