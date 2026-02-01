import React from 'react';
import { twMerge } from 'tailwind-merge';

const Card = ({ className, children, ...props }) => {
    return (
        <div
            className={twMerge(
                "rounded-xl border bg-card text-card-foreground shadow",
                className
            )}
            {...props}
        >
            {children}
        </div>
    );
};

export { Card };
