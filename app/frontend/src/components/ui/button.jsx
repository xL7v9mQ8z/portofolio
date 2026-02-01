import React from 'react';
import { twMerge } from 'tailwind-merge';

const Button = ({ className, variant = 'primary', size = 'default', ...props }) => {
    const variants = {
        primary: "bg-teal-600 text-white hover:bg-teal-700 shadow-md",
        outline: "border border-gray-200 bg-transparent hover:bg-gray-100 text-gray-900",
        ghost: "hover:bg-gray-100 text-gray-700",
        link: "text-teal-600 underline-offset-4 hover:underline",
    };

    const sizes = {
        default: "h-10 px-4 py-2",
        sm: "h-8 px-3 text-xs",
        lg: "h-12 px-8 text-lg",
        icon: "h-10 w-10",
    };

    return (
        <button
            className={twMerge(
                "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-teal-500 disabled:pointer-events-none disabled:opacity-50",
                variants[variant],
                sizes[size],
                className
            )}
            {...props}
        />
    );
};

export { Button };
