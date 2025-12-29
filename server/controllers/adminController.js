const AnalysisLog = require('../models/AnalysisLog');
const User = require('../models/User');

exports.getStats = async (req, res) => {
    try {
        const totalAnalyses = await AnalysisLog.countDocuments();
        const riskyClauses = await AnalysisLog.countDocuments({ riskLevel: 'High' });
        const recentLogs = await AnalysisLog.find().sort({ createdAt: -1 }).limit(10);

        res.json({
            totalAnalyses,
            riskyClauses,
            recentLogs
        });
    } catch (error) {
        console.error(error);
        res.status(500).send('Server Error');
    }
};

exports.getUsers = async (req, res) => {
    try {
        const users = await User.find().select('-password');
        res.json(users);
    } catch (error) {
        res.status(500).send('Server Error');
    }
};
