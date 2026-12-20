import { useState } from 'react';
import { ArrowDownRight } from 'lucide-react';
import type { TranslationDictionary } from '../i18n/types.ts';
import {
  estimateEngagement,
  type EngagementGoal,
  type MaturityLevel,
  type RecommendedTrackId,
} from '../shared/estimator.ts';
import type { ContactTopic } from '../shared/contact.ts';

interface TrainingAndEstimatorProps {
  copy: TranslationDictionary['training'];
  onApplyScope: (payload: {
    topic: ContactTopic;
    teamSize: number;
    note: string;
  }) => void;
}

const MATURITY_KEYS: MaturityLevel[] = ['exploring', 'piloting', 'scaling'];
const GOAL_KEYS: EngagementGoal[] = ['upskill', 'accelerate', 'agents'];

export function TrainingAndEstimator({
  copy,
  onApplyScope,
}: TrainingAndEstimatorProps) {
  const [activeTrackId, setActiveTrackId] =
    useState<RecommendedTrackId>('discovery');
  const [teamSize, setTeamSize] = useState<number>(10);
  const [maturity, setMaturity] = useState<MaturityLevel>('piloting');
  const [goal, setGoal] = useState<EngagementGoal>('upskill');

  const activeTrack =
    copy.tracks.find((track) => track.id === activeTrackId) ?? copy.tracks[0];
  const estimate = estimateEngagement({ teamSize, maturity, goal });
  const recommendedTrack =
    copy.tracks.find((track) => track.id === estimate.recommendedTrack) ??
    copy.tracks[0];

  const handleUseScope = () => {
    const topic: ContactTopic =
      goal === 'agents'
        ? 'agents'
        : goal === 'accelerate'
          ? 'engineering'
          : 'training';
    const note = `${copy.estimator.recommendationLabel}: ${recommendedTrack.title} (${estimate.durationDays} ${copy.estimator.daysUnit}, ${teamSize} ${copy.estimator.teamUnit}, ${copy.estimator.maturityOptions[maturity]}).`;
    onApplyScope({ topic, teamSize, note });
    const contactEl = document.getElementById('contact');
    contactEl?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="training"
      className="gradient-section-tint border-y border-[#E2E8F0] bg-white/70 py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <h2
            className="font-display text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            {copy.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#475569] sm:text-lg">
            {copy.subheading}
          </p>
        </div>

        {/* Interactive segmented track tabs */}
        <div
          role="tablist"
          aria-label={copy.heading}
          className="mt-10 inline-flex flex-wrap gap-1 rounded-xl border border-[#E2E8F0] bg-[#F1F5F9] p-1"
        >
          {copy.tracks.map((track) => {
            const isSelected = track.id === activeTrackId;
            return (
              <button
                key={track.id}
                type="button"
                role="tab"
                id={`tab-${track.id}`}
                aria-selected={isSelected}
                aria-controls={`panel-${track.id}`}
                onClick={() => setActiveTrackId(track.id)}
                className={`whitespace-nowrap shrink-0 cursor-pointer rounded-lg px-4 py-2 text-sm font-medium transition-all duration-150 ${
                  isSelected
                    ? 'bg-white text-[#0F172A] shadow-sm'
                    : 'text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                {track.tabLabel}
              </button>
            );
          })}
        </div>

        <div className="mt-6 grid items-start gap-8 lg:grid-cols-12">
          {/* Selected Track Details */}
          <div
            role="tabpanel"
            id={`panel-${activeTrack.id}`}
            aria-labelledby={`tab-${activeTrack.id}`}
            className="rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-8 lg:col-span-7"
          >
            <p className="font-mono text-xs font-medium text-[#0891B2]">
              {activeTrack.durationMeta}
            </p>
            <h3 className="font-display mt-2 text-2xl font-semibold tracking-tight text-[#0F172A]">
              {activeTrack.title}
            </h3>
            <p className="mt-2 text-sm font-medium text-[#334155]">
              {activeTrack.audience}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#475569] sm:text-base">
              {activeTrack.summary}
            </p>

            <div className="mt-8 grid gap-6 border-t border-[#E2E8F0] pt-6 sm:grid-cols-2">
              <div>
                <h4 className="font-display text-sm font-semibold text-[#0F172A]">
                  {copy.agendaHeading}
                </h4>
                <ol className="mt-3 space-y-3 text-sm text-[#475569]">
                  {activeTrack.agenda.map((item) => (
                    <li key={item.step}>
                      <span className="block font-semibold text-[#0F172A]">
                        {item.step}
                      </span>
                      <span className="mt-0.5 block leading-snug">
                        {item.detail}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
              <div>
                <h4 className="font-display text-sm font-semibold text-[#0F172A]">
                  {copy.deliverablesHeading}
                </h4>
                <ul className="mt-3 space-y-2.5 text-sm text-[#334155]">
                  {activeTrack.deliverables.map((del) => (
                    <li key={del} className="leading-snug">
                      — {del}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Interactive Workshop Scope Estimator */}
          <div
            id="estimator"
            className="rounded-2xl border border-[#CBD5E1] bg-gradient-to-br from-[#F8FAFC] via-white to-[#EEF2FF] p-6 sm:p-8 lg:col-span-5"
          >
            <h3 className="font-display text-xl font-semibold tracking-tight text-[#0F172A]">
              {copy.estimator.heading}
            </h3>
            <p className="mt-1.5 text-sm text-[#475569]">
              {copy.estimator.subheading}
            </p>

            <div className="mt-6 space-y-5">
              <div>
                <div className="flex items-center justify-between text-sm">
                  <label
                    htmlFor="estimator-team-size"
                    className="font-medium text-[#0F172A]"
                  >
                    {copy.estimator.teamSizeLabel}
                  </label>
                  <span className="font-mono tabular-nums font-semibold text-[#2563EB]">
                    {teamSize} {copy.estimator.teamUnit}
                  </span>
                </div>
                <input
                  id="estimator-team-size"
                  type="range"
                  min={2}
                  max={48}
                  step={1}
                  value={teamSize}
                  onChange={(e) => setTeamSize(Number(e.target.value))}
                  className="mt-2 h-2 w-full cursor-pointer accent-[#2563EB]"
                />
              </div>

              <div>
                <p className="text-sm font-medium text-[#0F172A]">
                  {copy.estimator.maturityLabel}
                </p>
                <div className="mt-2 grid grid-cols-3 gap-1.5 rounded-lg bg-[#E2E8F0]/70 p-1">
                  {MATURITY_KEYS.map((key) => {
                    const active = maturity === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setMaturity(key)}
                        className={`cursor-pointer truncate rounded-md px-2 py-2 text-xs font-medium transition-colors ${
                          active
                            ? 'bg-white text-[#0F172A] shadow-sm'
                            : 'text-[#475569] hover:text-[#0F172A]'
                        }`}
                      >
                        {copy.estimator.maturityOptions[key]}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="text-sm font-medium text-[#0F172A]">
                  {copy.estimator.goalLabel}
                </p>
                <div className="mt-2 flex flex-col gap-1.5">
                  {GOAL_KEYS.map((key) => {
                    const active = goal === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setGoal(key)}
                        className={`cursor-pointer rounded-lg border px-3.5 py-2.5 text-left text-xs font-medium transition-colors sm:text-sm ${
                          active
                            ? 'border-[#2563EB] bg-[#EFF6FF] text-[#1D4ED8]'
                            : 'border-[#E2E8F0] bg-white text-[#334155] hover:border-[#94A3B8]'
                        }`}
                      >
                        {copy.estimator.goalOptions[key]}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="mt-6 border-t border-[#CBD5E1] pt-5">
              <p className="text-xs font-medium text-[#475569]">
                {copy.estimator.recommendationLabel}
              </p>
              <button
                type="button"
                onClick={() => setActiveTrackId(estimate.recommendedTrack)}
                className="font-display mt-1 cursor-pointer text-left text-lg font-bold text-[#1D4ED8] hover:underline underline-offset-4"
              >
                {recommendedTrack.tabLabel}
              </button>

              <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 text-xs">
                <div>
                  <dt className="text-[#64748B]">{copy.estimator.durationLabel}</dt>
                  <dd className="font-mono tabular-nums mt-0.5 text-sm font-semibold text-[#0F172A]">
                    {estimate.durationDays} {copy.estimator.daysUnit}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#64748B]">{copy.estimator.hoursLabel}</dt>
                  <dd className="font-mono tabular-nums mt-0.5 text-sm font-semibold text-[#0F172A]">
                    {estimate.workshopHours} {copy.estimator.hoursUnit}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#64748B]">{copy.estimator.cohortsLabel}</dt>
                  <dd className="font-mono tabular-nums mt-0.5 text-sm font-semibold text-[#0F172A]">
                    {estimate.cohorts}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#64748B]">{copy.estimator.cadenceLabel}</dt>
                  <dd className="font-mono tabular-nums mt-0.5 text-sm font-semibold text-[#0F172A]">
                    {estimate.cadenceWeeks} {copy.estimator.weeksUnit}
                  </dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={handleUseScope}
                className="gradient-brand-bg mt-6 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-white transition-transform duration-150 hover:-translate-y-0.5"
              >
                {copy.estimator.cta}
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
