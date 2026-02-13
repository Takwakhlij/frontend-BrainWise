import React from 'react';

export const ProgressBar = ({ value, max = 100, color = 'var(--color-primary)', height = '8px', className = '' }) => {
    const percentage = Math.min(100, Math.max(0, (value / max) * 100));

    return (
        <div className={`progress-bg ${className}`} style={{
            width: '100%',
            background: 'var(--color-border)',
            borderRadius: '999px',
            height: height,
            overflow: 'hidden'
        }}>
            <div className="progress-fill" style={{
                width: `${percentage}%`,
                height: '100%',
                background: color,
                borderRadius: '999px',
                transition: 'width 0.5s ease-out'
            }} />
        </div>
    );
};
