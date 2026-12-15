const Usage = require('../models/Usage');
const PLANS = require('../config/plans');

const getCurrentBillingPeriod = () => {
  const now = new Date();
  return `${now.getUTCFullYear()}-${String(now.getUTCMonth() + 1).padStart(2, '0')}`;
};

const checkCredits = async (user, operationType) => {
  const plan = PLANS[user.plan || 'free'] || PLANS.free;
  const billingPeriod = getCurrentBillingPeriod();

  const usages = await Usage.find({ userId: user._id, billingPeriod });
  const totalUsed = usages.reduce((sum, u) => sum + u.creditsUsed, 0);

  if (totalUsed >= plan.monthlyCredits) {
    return { allowed: false, message: `Monthly credit limit (${plan.monthlyCredits}) reached for your ${plan.name} plan.` };
  }

  if (operationType === 'background-remove') {
    const bgUsed = usages
      .filter((u) => u.operationType === 'background-remove')
      .reduce((sum, u) => sum + u.creditsUsed, 0);
    if (bgUsed >= plan.bgRemoveCredits) {
      return {
        allowed: false,
        message: `Monthly AI background removal limit (${plan.bgRemoveCredits}) reached for your ${plan.name} plan.`,
      };
    }
  }

  return { allowed: true };
};

const recordUsage = async (userId, operationType, creditsUsed = 1) => {
  const billingPeriod = getCurrentBillingPeriod();
  return Usage.create({
    userId,
    operationType,
    creditsUsed,
    billingPeriod,
  });
};

module.exports = { checkCredits, recordUsage, getCurrentBillingPeriod };
