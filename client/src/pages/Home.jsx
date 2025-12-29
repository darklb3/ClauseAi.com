import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { analyzeClause } from '../services/api';
import AnalysisResult from '../components/AnalysisResult';
import { ArrowRight, Loader2 } from 'lucide-react';

const Home = () => {
    const [clause, setClause] = useState('');
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleAnalyze = async (e) => {
        e.preventDefault();
        if (!clause.trim()) return;

        setLoading(true);
        setError('');
        setResult(null);

        try {
            const data = await analyzeClause(clause);
            setResult(data);
        } catch (err) {
            setError('Failed to analyze clause. Please try again.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <Helmet>
                <title>Explain This Contract Clause | Free Instant Plain English Explanation</title>
                <meta name="description" content="Confused by legal jargon? Paste any contract clause for free AI explanation. No signup required. Get plain English translation in 60 seconds." />
                <link rel="canonical" href="https://contractsimplifier.com/explain-this-contract-clause" />
            </Helmet>

            <section className="max-w-4xl mx-auto px-4 py-12">
                <div className="text-center mb-10">
                    <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4">
                        What Does This Contract Clause Mean?
                    </h1>
                    <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                        Free AI Explanation Tool. Confused by legal jargon? Paste any contract clause below for an instant plain English explanation.
                    </p>
                </div>

                <div className="bg-white rounded-xl shadow-xl p-6 md:p-8 border border-slate-100">
                    <form onSubmit={handleAnalyze}>
                        <div className="mb-4">
                            <textarea
                                className="w-full h-48 p-4 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary focus:border-transparent text-lg resize-none"
                                placeholder="Paste your confusing contract clause here..."
                                value={clause}
                                onChange={(e) => setClause(e.target.value)}
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading || !clause.trim()}
                            className="w-full bg-primary hover:bg-blue-700 text-white font-bold py-4 px-6 rounded-lg text-lg flex items-center justify-center transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? (
                                <>
                                    <Loader2 className="animate-spin mr-2" /> Analyzing...
                                </>
                            ) : (
                                <>
                                    Explain This Clause Free <ArrowRight className="ml-2" />
                                </>
                            )}
                        </button>
                    </form>

                    {error && (
                        <div className="mt-4 p-4 bg-red-50 text-red-700 rounded-lg">
                            {error}
                        </div>
                    )}

                    <AnalysisResult data={result} />
                </div>

                <div className="mt-16 grid md:grid-cols-3 gap-8 text-center">
                    <div className="p-6 bg-white rounded-lg shadow-sm">
                        <div className="text-3xl mb-2">⚡</div>
                        <h3 className="font-bold mb-2">Instant Analysis</h3>
                        <p className="text-slate-500">Get results in seconds using advanced AI technology.</p>
                    </div>
                    <div className="p-6 bg-white rounded-lg shadow-sm">
                        <div className="text-3xl mb-2">🛡️</div>
                        <h3 className="font-bold mb-2">Risk Assessment</h3>
                        <p className="text-slate-500">Know exactly how risky a clause is before you sign.</p>
                    </div>
                    <div className="p-6 bg-white rounded-lg shadow-sm">
                        <div className="text-3xl mb-2">📝</div>
                        <h3 className="font-bold mb-2">Plain English</h3>
                        <p className="text-slate-500">No more legalese. Understand what you are agreeing to.</p>
                    </div>
                </div>
            </section>
        </>
    );
};

export default Home;
