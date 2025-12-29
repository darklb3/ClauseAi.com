import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const analyzeClause = async (clause) => {
    const response = await axios.post(`${API_URL}/analyze`, { clause });
    return response.data;
};

export const getAdminStats = async (token) => {
    const response = await axios.get(`${API_URL}/admin/stats`, {
        headers: { 'x-auth-token': token }
    });
    return response.data;
};
