import React from 'react';

export const Skeleton = ({ width, height, borderRadius = '4px', className = '', style = {} }) => {
    return (
        <div
            className={`skeleton ${className}`}
            style={{
                width,
                height,
                borderRadius,
                backgroundColor: 'var(--color-border)',
                opacity: 0.7,
                animation: 'pulse 1.5s infinite ease-in-out',
                ...style
            }}
        />
    );
};
