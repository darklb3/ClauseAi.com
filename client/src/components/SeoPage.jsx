import React from 'react';
import { Helmet } from 'react-helmet-async';

const SeoPage = ({ title, description, h1, children, canonical }) => {
    return (
        <>
            <Helmet>
                <title>{title} | Contract Simplifier</title>
                <meta name="description" content={description} />
                {canonical && <link rel="canonical" href={`https://contractsimplifier.com${canonical}`} />}
            </Helmet>

            <div className="max-w-4xl mx-auto">
                <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">{h1}</h1>
                <div className="prose prose-lg prose-slate max-w-none">
                    {children}
                </div>
            </div>
        </>
    );
};

export default SeoPage;
