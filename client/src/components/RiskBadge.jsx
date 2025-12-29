import React from 'react';

const RiskBadge = ({ level, score }) => {
    const getColors = () => {
        switch (level?.toLowerCase()) {
            case 'high':
                return 'bg-red-100 text-red-800 border-red-200';
            case 'medium':
                return 'bg-yellow-100 text-yellow-800 border-yellow-200';
            case 'low':
                return 'bg-green-100 text-green-800 border-green-200';
            default:
                return 'bg-gray-100 text-gray-800 border-gray-200';
        }
    };

    return (
        <div className={`inline-flex items-center px-3 py-1 rounded-full border ${getColors()}`}>
            <span className="font-medium text-sm">{level} Risk</span>
            {score !== undefined && (
                <span className="ml-2 pl-2 border-l border-current opacity-75 text-xs">
                    Score: {score}/100
                </span>
            )}
        </div>
    );
};

export default RiskBadge;
