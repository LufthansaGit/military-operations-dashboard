import React from 'react';

export function Card({ children, className }) {
    return <div className={`bg-gray-800 p-4 rounded-xl ${className}`}>{children}</div>;
}

export function CardContent({ children, className }) {
    return <div className={className}>{children}</div>;
}