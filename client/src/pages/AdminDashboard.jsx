import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import RiskBadge from '../components/RiskBadge';

const AdminDashboard = () => {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchStats = async () => {
            const token = localStorage.getItem('token');
            if (!token) {
                navigate('/admin/login');
                return;
            }

            try {
                const res = await axios.get('http://localhost:5000/api/admin/stats', {
                    headers: { 'x-auth-token': token }
                });
                setStats(res.data);
                setLoading(false);
            } catch (err) {
                console.error(err);
                if (err.response?.status === 401) {
                    localStorage.removeItem('token');
                    navigate('/admin/login');
                }
            }
        };

        fetchStats();
    }, [navigate]);

    if (loading) return <div className="p-10 text-center">Loading Dashboard...</div>;

    return (
        <div className="container mx-auto p-6">
            <h2 className="text-3xl font-bold mb-8">Admin Dashboard</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                <div className="bg-white p-6 rounded-lg shadow-md border border-slate-200">
                    <h3 className="text-slate-500 font-medium uppercase text-sm">Total Analyses</h3>
                    <p className="text-4xl font-bold mt-2 text-primary">{stats.totalAnalyses}</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-md border border-slate-200">
                    <h3 className="text-slate-500 font-medium uppercase text-sm">Risky CLauses Identified</h3>
                    <p className="text-4xl font-bold mt-2 text-red-600">{stats.riskyClauses}</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-md border border-slate-200">
                    <h3 className="text-slate-500 font-medium uppercase text-sm">System Status</h3>
                    <p className="text-4xl font-bold mt-2 text-green-600">Active</p>
                </div>
            </div>

            <h3 className="text-xl font-bold mb-4">Recent Activity</h3>
            <div className="bg-white rounded-lg shadow overflow-hidden border border-slate-200">
                <table className="min-w-full divide-y divide-slate-200">
                    <thead className="bg-slate-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Date</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Risk Level</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Score</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Preview</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-slate-200">
                        {stats.recentLogs.map((log) => (
                            <tr key={log._id}>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                                    {new Date(log.createdAt).toLocaleDateString()}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <RiskBadge level={log.riskLevel} />
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-900">
                                    {log.riskScore}
                                </td>
                                <td className="px-6 py-4 text-sm text-slate-500 truncate max-w-xs">
                                    {log.originalText.substring(0, 50)}...
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AdminDashboard;
