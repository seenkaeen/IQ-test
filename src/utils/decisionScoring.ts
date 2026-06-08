import { decisionScenarios } from "../data/decisionScenarios";
import {
  decisionSkillOrder,
  type DecisionAnswers,
  type DecisionResult,
  type DecisionScenario,
  type DecisionSkill,
  type DecisionSkillBreakdown
} from "../types";

const MAX_SKILL_PER_SCENARIO = 4;

export function calculateDecisionResult(answers: DecisionAnswers, completedAt: string): DecisionResult {
  const skillScores = Object.fromEntries(decisionSkillOrder.map((skill) => [skill, 0])) as Record<DecisionSkill, number>;

  decisionScenarios.forEach((scenario) => {
    const selectedOption = scenario.options.find((option) => option.id === answers[scenario.id]);
    if (!selectedOption) {
      return;
    }

    decisionSkillOrder.forEach((skill) => {
      skillScores[skill] += selectedOption.scores[skill];
    });
  });

  const maxSkillScore = decisionScenarios.length * MAX_SKILL_PER_SCENARIO;
  const totalScore = decisionSkillOrder.reduce((total, skill) => total + skillScores[skill], 0);
  const maxScore = maxSkillScore * decisionSkillOrder.length;
  const percentage = Math.round((totalScore / maxScore) * 100);
  const skillBreakdown = decisionSkillOrder.map((skill) => buildSkillBreakdown(skill, skillScores[skill], maxSkillScore));
  const sortedSkills = [...skillBreakdown].sort((a, b) => b.percentage - a.percentage);
  const topSkills = sortedSkills.slice(0, 2).map((item) => item.skill);
  const growthSkills = sortedSkills.slice(-2).map((item) => item.skill);
  const band = decisionBand(percentage);

  return {
    totalScore,
    maxScore,
    percentage,
    bandLabel: band.bandLabel,
    profileSummary: buildProfileSummary(topSkills, growthSkills, band.summary),
    topSkills,
    growthSkills,
    skillBreakdown,
    strengths: buildStrengths(topSkills),
    improvementPlan: buildImprovementPlan(growthSkills),
    answers,
    completedAt
  };
}

export function maxDecisionScore() {
  return decisionScenarios.length * decisionSkillOrder.length * MAX_SKILL_PER_SCENARIO;
}

export function scenarioDecisionScore(scenario: DecisionScenario, selectedOptionId?: string) {
  const selectedOption = scenario.options.find((option) => option.id === selectedOptionId);
  if (!selectedOption) {
    return 0;
  }

  return decisionSkillOrder.reduce((total, skill) => total + selectedOption.scores[skill], 0);
}

function buildSkillBreakdown(skill: DecisionSkill, score: number, maxScore: number): DecisionSkillBreakdown {
  const percentage = Math.round((score / maxScore) * 100);

  return {
    skill,
    score,
    maxScore,
    percentage,
    interpretation: skillInterpretation(skill, percentage)
  };
}

function decisionBand(percentage: number) {
  if (percentage >= 86) {
    return {
      bandLabel: "Excellent decision profile",
      summary:
        "You consistently chose options that balance evidence, risk, fairness, priorities, and long-term consequences."
    };
  }

  if (percentage >= 74) {
    return {
      bandLabel: "Strong decision profile",
      summary:
        "You usually make structured, well-calibrated decisions, with a few areas where pressure or tradeoffs may still pull you off course."
    };
  }

  if (percentage >= 62) {
    return {
      bandLabel: "Developing strategic judgment",
      summary:
        "You often identify reasonable choices, but your decisions may become uneven when evidence is incomplete or priorities conflict."
    };
  }

  if (percentage >= 48) {
    return {
      bandLabel: "Inconsistent decision process",
      summary:
        "You show useful instincts in some scenarios, but may rely too much on speed, comfort, confidence, or social pressure."
    };
  }

  return {
    bandLabel: "Needs more structured decision practice",
    summary:
      "The responses suggest you would benefit from slowing down, defining criteria, checking assumptions, and weighing consequences more explicitly."
  };
}

function buildProfileSummary(topSkills: DecisionSkill[], growthSkills: DecisionSkill[], bandSummary: string) {
  return `${bandSummary} Your strongest signals were ${topSkills.join(" and ").toLowerCase()}. The biggest growth opportunities were ${growthSkills.join(" and ").toLowerCase()}.`;
}

function buildStrengths(skills: DecisionSkill[]) {
  const copy: Record<DecisionSkill, string> = {
    "Evidence use": "You are good at looking past confidence and popularity to ask what the facts actually support.",
    "Risk calibration": "You tend to notice both probability and impact instead of treating all risks as equal.",
    "Ethical judgment": "You often preserve fairness, honesty, and trust even when shortcuts look convenient.",
    Prioritization: "You are strong at protecting the most important objective when time, attention, or resources are limited.",
    Adaptability: "You can update your plan when new evidence appears instead of defending a weak original position.",
    "Long-term thinking": "You usually consider future trust, learning, and consequences rather than only the immediate win."
  };

  return skills.map((skill) => copy[skill]);
}

function buildImprovementPlan(skills: DecisionSkill[]) {
  const copy: Record<DecisionSkill, string> = {
    "Evidence use": "Before deciding, write down the strongest evidence for and against your preferred option. Separate facts from assumptions.",
    "Risk calibration": "For each option, estimate likelihood, impact, and reversibility. Pay special attention to low-probability, high-impact failures.",
    "Ethical judgment": "Ask who benefits, who carries the cost, and whether you would defend the choice openly if questioned.",
    Prioritization: "Define the one outcome that matters most before comparing options. Avoid doing easy or visible tasks just because they feel productive.",
    Adaptability: "Treat changing your mind as a skill. Decide what evidence would make you pivot before you become emotionally attached.",
    "Long-term thinking": "Ask how the choice affects trust, learning, options, and reputation one month or one year later."
  };

  return skills.map((skill) => copy[skill]);
}

function skillInterpretation(skill: DecisionSkill, percentage: number) {
  const level = percentage >= 80 ? "strong" : percentage >= 65 ? "solid" : percentage >= 50 ? "mixed" : "needs practice";

  const copy: Record<DecisionSkill, Record<string, string>> = {
    "Evidence use": {
      strong: "You consistently check claims against evidence.",
      solid: "You usually use evidence well, though persuasive people or familiar options may still influence you.",
      mixed: "You sometimes use evidence, but may accept weak signals when under pressure.",
      "needs practice": "You may be deciding before checking whether the evidence is strong enough."
    },
    "Risk calibration": {
      strong: "You balance likelihood, impact, and reversibility well.",
      solid: "You usually notice major risks, with some room to improve proportional responses.",
      mixed: "You may underreact to hidden risk or overreact to uncertainty.",
      "needs practice": "You may need a more explicit risk checklist before committing."
    },
    "Ethical judgment": {
      strong: "You protect trust and fairness even when shortcuts are tempting.",
      solid: "You generally value fairness, though ambiguous pressure can blur boundaries.",
      mixed: "You may need to slow down when convenience conflicts with integrity.",
      "needs practice": "You may be undervaluing transparency, fairness, or accountability."
    },
    Prioritization: {
      strong: "You focus on the highest-value constraint and avoid distracting work.",
      solid: "You usually rank priorities well, with occasional pull toward visible or easy tasks.",
      mixed: "You may spread effort too thin or confuse urgency with importance.",
      "needs practice": "You may need to define success criteria before choosing actions."
    },
    Adaptability: {
      strong: "You update plans well when new information appears.",
      solid: "You can adapt, though you may sometimes wait too long to pivot.",
      mixed: "You may defend an original idea longer than the evidence supports.",
      "needs practice": "You may treat changing direction as failure rather than good judgment."
    },
    "Long-term thinking": {
      strong: "You consistently consider future trust, learning, and consequences.",
      solid: "You often think beyond the immediate result, with some short-term pull under pressure.",
      mixed: "You may sometimes trade future value for quick wins.",
      "needs practice": "You may need to ask what this choice costs later, not only what it gives now."
    }
  };

  return copy[skill][level];
}
