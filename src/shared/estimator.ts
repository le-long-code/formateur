export type MaturityLevel = 'exploring' | 'piloting' | 'scaling';
export type EngagementGoal = 'upskill' | 'accelerate' | 'agents';
export type RecommendedTrackId = 'discovery' | 'sprint' | 'coaching';

export interface EstimatorInput {
  teamSize: number;
  maturity: MaturityLevel;
  goal: EngagementGoal;
}

export interface EstimatorOutput {
  recommendedTrack: RecommendedTrackId;
  durationDays: number;
  workshopHours: number;
  cohorts: number;
  prepHours: number;
  cadenceWeeks: number;
}

export function estimateEngagement(input: EstimatorInput): EstimatorOutput {
  const safeTeamSize = Math.min(80, Math.max(2, Math.round(input.teamSize)));
  const cohorts = Math.ceil(safeTeamSize / 12);

  let recommendedTrack: RecommendedTrackId = 'discovery';
  if (input.goal === 'agents' || input.maturity === 'scaling') {
    recommendedTrack = 'coaching';
  } else if (input.goal === 'accelerate' || input.maturity === 'piloting') {
    recommendedTrack = 'sprint';
  }

  if (recommendedTrack === 'discovery') {
    const durationDays = cohorts === 1 ? 1 : 2;
    return {
      recommendedTrack,
      durationDays,
      workshopHours: cohorts * 7,
      cohorts,
      prepHours: 3 + cohorts,
      cadenceWeeks: Math.max(1, cohorts),
    };
  }

  if (recommendedTrack === 'sprint') {
    const durationDays = 3 * cohorts + (input.goal === 'accelerate' ? 1 : 0);
    return {
      recommendedTrack,
      durationDays,
      workshopHours: cohorts * 14,
      cohorts,
      prepHours: 6 + cohorts * 2,
      cadenceWeeks: Math.max(2, cohorts * 2),
    };
  }

  const durationDays = Math.min(20, 6 + cohorts * 2 + (input.maturity === 'scaling' ? 2 : 0));
  return {
    recommendedTrack,
    durationDays,
    workshopHours: cohorts * 18,
    cohorts,
    prepHours: 8 + cohorts * 2,
    cadenceWeeks: Math.max(4, cohorts * 3),
  };
}
