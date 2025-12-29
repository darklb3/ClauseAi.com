const mongoose = require('mongoose');

const analysisLogSchema = new mongoose.Schema({
    originalText: {
        type: String,
        required: true,
    },
    simplifiedText: {
        type: String,
        required: true,
    },
    riskScore: {
        type: Number, // 1-100 or 1-3 (Low/Medium/High)
        required: true,
    },
    riskLevel: {
        type: String,
        enum: ['Low', 'Medium', 'High'],
        required: true,
    },
    requestId: {
        type: String,
        unique: true
    },
    ipAddress: String, // For rate limiting/tracking
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

module.exports = mongoose.model('AnalysisLog', analysisLogSchema);
