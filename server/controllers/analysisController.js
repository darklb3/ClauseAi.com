const AnalysisLog = require('../models/AnalysisLog');
const openaiService = require('../services/openaiService');

exports.analyzeClause = async (req, res) => {
    try {
        const { clause } = req.body;

        if (!clause || clause.length < 10) {
            return res.status(400).json({ error: 'Please provide a valid contract clause.' });
        }

        // Call AI Service
        const analysisResult = await openaiService.analyzeClause(clause);

        // Save to Database
        const log = new AnalysisLog({
            originalText: clause,
            simplifiedText: analysisResult.explanation,
            riskScore: analysisResult.riskScore,
            riskLevel: analysisResult.riskLevel,
            ipAddress: req.ip,
        });

        // Non-blocking save
        log.save().catch(err => console.error("Error saving log:", err));

        res.json(analysisResult);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Server error during analysis." });
    }
};
