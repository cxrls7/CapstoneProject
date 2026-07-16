// US-05: Level and progress bar
// Simple threshold-based leveling formula, easy to explain/demo and to tune later.
const LEVEL_THRESHOLDS = [0, 50, 150, 300, 500, 800, 1200, 1700, 2300, 3000];

const getLevelForPoints = (points) => {
  let level = 1;
  for (let i = 0; i < LEVEL_THRESHOLDS.length; i += 1) {
    if (points >= LEVEL_THRESHOLDS[i]) level = i + 1;
  }
  return level;
};

const getProgressToNextLevel = (points) => {
  const currentLevel = getLevelForPoints(points);
  const currentThreshold = LEVEL_THRESHOLDS[currentLevel - 1];
  const nextThreshold = LEVEL_THRESHOLDS[currentLevel] ?? null;

  if (nextThreshold === null) {
    return { currentLevel, percentToNextLevel: 100, pointsToNextLevel: 0, nextThreshold: null };
  }

  const percentToNextLevel = Math.round(
    ((points - currentThreshold) / (nextThreshold - currentThreshold)) * 100
  );

  return {
    currentLevel,
    percentToNextLevel,
    pointsToNextLevel: nextThreshold - points,
    nextThreshold,
  };
};

module.exports = { getLevelForPoints, getProgressToNextLevel, LEVEL_THRESHOLDS };
