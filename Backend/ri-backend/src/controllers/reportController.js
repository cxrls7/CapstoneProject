const asyncHandler = require('../utils/asyncHandler');
const { buildIndividualReport, getPersonalHistory } = require('../services/reportService');

// US-09: TL views a specific individual performance report
const getIndividualReport = asyncHandler(async (req, res) => {
  const report = await buildIndividualReport(req.params.attemptId);
  res.status(200).json({ success: true, report });
});

// US-10: Coder views their own performance history
const getMyHistory = asyncHandler(async (req, res) => {
  const history = await getPersonalHistory(req.user._id);
  res.status(200).json({ success: true, count: history.length, history });
});

module.exports = { getIndividualReport, getMyHistory };
