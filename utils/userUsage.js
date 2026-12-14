// now = Abhi ka current time.

// user.usage.resetAt = User ka previously saved reset time.

export const restUsageIfNeed = async (user) => {
  const now = new Date();

  if (now > user.usage.restAt) {
    user.usage.tokenUsed = 0;
    user.usage.restAt = new Date(Date.now() + 5 * 60 * 60 * 1000);
  }
  await user.save();
};

export const hasTokenLimitReached = (user) => {
  return user.usage.tokenUsed >= user.usage.tokenLimit;
};

export const addUserTokenUsage = async (user, totalTokens) => {
  user.usage.tokenUsed = user.usage.tokenUsed + totalTokens;
  user.usage.totalTokenUsed = user.usage.totalTokenUsed + totalTokens;

  await user.save();
};

// tokenUsed = Current 5-hour usage.
// totalTokenUsed = User ke account ka lifetime token usage.
