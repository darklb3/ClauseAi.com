import React from 'react';
import RiskBadge from './RiskBadge';
import { Copy } from 'lucide-react';

const AnalysisResult = ({ data }) => {
    if (!data) return null;

    return (
        <div className="bg-white rounded-lg shadow-lg overflow-hidden border border-slate-200 mt-6">
            <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-bold text-slate-800">Plain English Explanation</h3>
                    <RiskBadge level={data.riskLevel} score={data.riskScore} />
                </div>

                <p className="text-lg text-slate-700 leading-relaxed mb-6">
                    {data.explanation}
                </p>

                {data.alternativeLanguage && (
                    <div className="bg-blue-50 rounded-md p-4 border border-blue-100">
                        <h4 className="text-sm font-semibold text-blue-900 uppercase tracking-wide mb-2">
                            Better Alternative Language
                        </h4>
                        <div className="relative group">
                            <p className="text-slate-800 font-mono text-sm">
                                {data.alternativeLanguage}
                            </p>
                            <button
                                className="absolute top-0 right-0 p-1 text-blue-400 hover:text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity"
                                title="Copy to clipboard"
                                onClick={() => navigator.clipboard.writeText(data.alternativeLanguage)}
                            >
                                <Copy size={16} />
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AnalysisResult;
