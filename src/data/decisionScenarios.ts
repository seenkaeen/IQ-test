import type { DecisionScenario, DecisionScores } from "../types";

const strong = (overrides: Partial<DecisionScores>): DecisionScores => ({
  "Evidence use": 2,
  "Risk calibration": 2,
  "Ethical judgment": 2,
  Prioritization: 2,
  Adaptability: 2,
  "Long-term thinking": 2,
  ...overrides
});

export const decisionScenarios: DecisionScenario[] = [
  {
    id: "dm-01",
    domain: "Uncertain Evidence",
    title: "Conflicting Study Data",
    scenario:
      "Your study group is choosing between two revision plans. One friend says practice tests are best because they helped last semester. Another says concept summaries are better because the upcoming exam is more theoretical. You have three days left.",
    prompt: "What is the strongest decision?",
    options: [
      {
        id: "A",
        label: "Split the time after checking the exam format",
        detail: "Look at the syllabus and sample questions, then divide time between practice tests and summaries based on what the exam actually rewards.",
        scores: strong({ "Evidence use": 4, "Risk calibration": 4, Prioritization: 4, Adaptability: 3, "Long-term thinking": 3 }),
        feedback: "Strong choice: it uses available evidence, avoids overcommitting to one anecdote, and protects time."
      },
      {
        id: "B",
        label: "Follow the friend who scored highest last semester",
        detail: "Use the method that helped the strongest student last time.",
        scores: strong({ "Evidence use": 2, "Risk calibration": 2, Prioritization: 3 }),
        feedback: "Reasonable but incomplete: past success matters, but the exam format may have changed."
      },
      {
        id: "C",
        label: "Spend all three days making summaries",
        detail: "Assume theory matters most and avoid practice tests.",
        scores: strong({ "Evidence use": 1, "Risk calibration": 1, Prioritization: 2 }),
        feedback: "This is too narrow. It may work if the assumption is right, but it ignores uncertainty."
      },
      {
        id: "D",
        label: "Debate until everyone agrees",
        detail: "Keep discussing until the group reaches full agreement.",
        scores: strong({ Prioritization: 0, Adaptability: 1 }),
        feedback: "Consensus is nice, but three days left makes prolonged debate costly."
      }
    ]
  },
  {
    id: "dm-02",
    domain: "Team Judgment",
    title: "The Quiet Warning",
    scenario:
      "A quiet teammate says your project plan has a serious flaw, but they struggle to explain it quickly. The deadline is close and the rest of the team wants to continue.",
    prompt: "What should you do first?",
    options: [
      {
        id: "A",
        label: "Give them a short structured check",
        detail: "Ask them to identify the assumption, the failure point, and a quick test the team can run in 15 minutes.",
        scores: strong({ "Evidence use": 4, "Risk calibration": 4, "Ethical judgment": 3, Prioritization: 4, Adaptability: 4 }),
        feedback: "Excellent: you respect dissent without letting vague concern derail the whole plan."
      },
      {
        id: "B",
        label: "Ignore it unless they can prove it immediately",
        detail: "Continue with the current plan because the warning is not yet clear.",
        scores: strong({ "Evidence use": 1, "Risk calibration": 1, "Ethical judgment": 1 }),
        feedback: "Risky: weak communication does not mean the risk is false."
      },
      {
        id: "C",
        label: "Cancel the plan and start over",
        detail: "Treat the warning as enough reason to reset the project.",
        scores: strong({ "Risk calibration": 1, Prioritization: 1, Adaptability: 2 }),
        feedback: "Too reactive. A warning deserves investigation, not instant abandonment."
      },
      {
        id: "D",
        label: "Vote on whether the concern matters",
        detail: "Let the majority decide if the warning is worth checking.",
        scores: strong({ "Evidence use": 1, "Risk calibration": 2, "Ethical judgment": 2 }),
        feedback: "Voting can hide real risk. Evidence should matter more than popularity."
      }
    ]
  },
  {
    id: "dm-03",
    domain: "Opportunity Cost",
    title: "Two Good Offers",
    scenario:
      "You can join an impressive competition team or accept a smaller mentorship opportunity. The team has prestige but heavy workload. The mentor has less status but directly matches your future goals.",
    prompt: "How do you decide?",
    options: [
      {
        id: "A",
        label: "Compare against your goal and capacity",
        detail: "Write the likely learning value, time cost, stress cost, and future relevance of each option, then choose the stronger fit.",
        scores: strong({ "Evidence use": 4, Prioritization: 4, "Long-term thinking": 4, "Risk calibration": 3 }),
        feedback: "Strong: it recognizes that prestige is only useful if it serves the actual goal."
      },
      {
        id: "B",
        label: "Pick the prestigious team",
        detail: "Choose the option that looks better on applications.",
        scores: strong({ Prioritization: 2, "Long-term thinking": 2, "Risk calibration": 1 }),
        feedback: "Prestige can matter, but this ignores fit and workload risk."
      },
      {
        id: "C",
        label: "Pick the mentor because it is easier",
        detail: "Choose the option that seems less stressful.",
        scores: strong({ "Risk calibration": 2, Prioritization: 2, "Long-term thinking": 2 }),
        feedback: "Stress matters, but choosing only by comfort may miss growth."
      },
      {
        id: "D",
        label: "Try to do both fully",
        detail: "Commit to both and assume you will manage somehow.",
        scores: strong({ "Risk calibration": 0, Prioritization: 0, "Long-term thinking": 1 }),
        feedback: "Overcommitment is a decision error when workload is already known."
      }
    ]
  },
  {
    id: "dm-04",
    domain: "Ethics",
    title: "Convenient Shortcut",
    scenario:
      "A classmate offers you a private document with answers from an old version of an assessment. They say the teacher reuses similar questions and everyone else is using it.",
    prompt: "What is the best response?",
    options: [
      {
        id: "A",
        label: "Refuse and study from allowed materials",
        detail: "Do not use the document; use practice problems and ask the teacher what resources are permitted.",
        scores: strong({ "Ethical judgment": 4, "Long-term thinking": 4, "Risk calibration": 4, "Evidence use": 3 }),
        feedback: "Strong: it protects integrity, avoids hidden penalties, and keeps the learning goal intact."
      },
      {
        id: "B",
        label: "Use it only to identify topics",
        detail: "Read the document but promise yourself not to memorize answers.",
        scores: strong({ "Ethical judgment": 1, "Risk calibration": 1 }),
        feedback: "This blurs the boundary. If the source is not allowed, partial use is still a risk."
      },
      {
        id: "C",
        label: "Use it because everyone else is",
        detail: "Treat it as fair because others have access too.",
        scores: strong({ "Ethical judgment": 0, "Long-term thinking": 0, "Risk calibration": 1 }),
        feedback: "Popularity does not make the choice fair or safe."
      },
      {
        id: "D",
        label: "Report everyone immediately",
        detail: "Send names to the teacher before checking the rules.",
        scores: strong({ "Ethical judgment": 2, "Evidence use": 1, "Risk calibration": 2 }),
        feedback: "Accountability matters, but acting without verifying details can create unnecessary harm."
      }
    ]
  },
  {
    id: "dm-05",
    domain: "Pressure",
    title: "The Fast Reply",
    scenario:
      "You receive a tense message accusing your team of missing a deadline. You think the accusation is unfair, and several people are copied on the thread.",
    prompt: "What is the wisest first move?",
    options: [
      {
        id: "A",
        label: "Pause, verify facts, then respond calmly",
        detail: "Check the timeline, identify what is true, and reply with a concise correction plus next step.",
        scores: strong({ "Evidence use": 4, "Risk calibration": 4, "Ethical judgment": 3, Prioritization: 4, Adaptability: 3 }),
        feedback: "Excellent: it prevents emotional escalation and keeps the focus on facts and repair."
      },
      {
        id: "B",
        label: "Reply immediately with your side",
        detail: "Defend the team while the facts are fresh.",
        scores: strong({ "Evidence use": 1, "Risk calibration": 1, Prioritization: 2 }),
        feedback: "Fast responses can feel satisfying but often create avoidable escalation."
      },
      {
        id: "C",
        label: "Ignore the message",
        detail: "Do not engage with unfair criticism.",
        scores: strong({ Prioritization: 1, Adaptability: 1, "Risk calibration": 1 }),
        feedback: "Avoiding it may let a false narrative stand and damage trust."
      },
      {
        id: "D",
        label: "Privately complain to teammates",
        detail: "Build support before replying.",
        scores: strong({ "Ethical judgment": 1, Prioritization: 1 }),
        feedback: "This may vent frustration, but it does not solve the actual problem."
      }
    ]
  },
  {
    id: "dm-06",
    domain: "Prioritization",
    title: "Too Many Tasks",
    scenario:
      "You have six tasks due tomorrow. Two are important and hard, two are easy but visible, and two are optional enrichment tasks. You have four focused hours.",
    prompt: "How should you approach the evening?",
    options: [
      {
        id: "A",
        label: "Rank by impact and deadline risk",
        detail: "Finish the two important tasks first, then handle the visible easy tasks if time remains.",
        scores: strong({ Prioritization: 4, "Risk calibration": 4, "Long-term thinking": 3, "Evidence use": 3 }),
        feedback: "Strong: it protects the highest-value work under a real time constraint."
      },
      {
        id: "B",
        label: "Clear the easy visible tasks first",
        detail: "Build momentum by doing what others will notice.",
        scores: strong({ Prioritization: 2, "Risk calibration": 1 }),
        feedback: "Momentum helps, but visibility can distract from importance."
      },
      {
        id: "C",
        label: "Do a little of everything",
        detail: "Touch all six tasks so none are completely ignored.",
        scores: strong({ Prioritization: 1, "Risk calibration": 2, Adaptability: 2 }),
        feedback: "This spreads effort thin and may leave important work unfinished."
      },
      {
        id: "D",
        label: "Start with enrichment",
        detail: "Do the optional tasks because they are interesting and may impress people.",
        scores: strong({ Prioritization: 0, "Risk calibration": 0, "Long-term thinking": 1 }),
        feedback: "Interest is not enough when required work is at risk."
      }
    ]
  },
  {
    id: "dm-07",
    domain: "Risk",
    title: "Prototype or Polish",
    scenario:
      "Your app demo is in two days. The interface looks rough, and one key feature sometimes fails. You can either polish the visuals or make the feature reliable.",
    prompt: "What should you prioritize?",
    options: [
      {
        id: "A",
        label: "Make the key feature reliable first",
        detail: "Stabilize the core feature, then use remaining time for targeted visual cleanup.",
        scores: strong({ Prioritization: 4, "Risk calibration": 4, "Long-term thinking": 3, Adaptability: 3 }),
        feedback: "Strong: a polished failure is worse than a plain but trustworthy demo."
      },
      {
        id: "B",
        label: "Polish the visuals first",
        detail: "Improve the first impression and hope the feature works during the demo.",
        scores: strong({ Prioritization: 1, "Risk calibration": 0 }),
        feedback: "This underestimates failure risk in the core experience."
      },
      {
        id: "C",
        label: "Add a new backup feature",
        detail: "Create something extra in case the main feature fails.",
        scores: strong({ Prioritization: 1, "Risk calibration": 2, Adaptability: 2 }),
        feedback: "Backups help, but adding scope before stabilizing the core is risky."
      },
      {
        id: "D",
        label: "Rewrite the whole app",
        detail: "Start fresh to remove hidden problems.",
        scores: strong({ "Risk calibration": 0, Prioritization: 0, Adaptability: 1 }),
        feedback: "A rewrite this late creates more uncertainty, not less."
      }
    ]
  },
  {
    id: "dm-08",
    domain: "Fairness",
    title: "Group Grade Dispute",
    scenario:
      "A group project receives one shared grade. One member contributed much less but says they were dealing with personal stress. Others want to remove their name.",
    prompt: "What is the fairest decision process?",
    options: [
      {
        id: "A",
        label: "Separate facts, context, and remedy",
        detail: "Document contributions, ask what support was communicated, and propose a fair adjustment or instructor conversation.",
        scores: strong({ "Ethical judgment": 4, "Evidence use": 4, "Risk calibration": 3, Adaptability: 3 }),
        feedback: "Excellent: it balances accountability with context and avoids impulsive punishment."
      },
      {
        id: "B",
        label: "Remove their name",
        detail: "Reward only the people who visibly did the work.",
        scores: strong({ "Ethical judgment": 1, "Evidence use": 2, "Risk calibration": 1 }),
        feedback: "This may be too harsh if the team never clarified expectations or support."
      },
      {
        id: "C",
        label: "Ignore the imbalance",
        detail: "Keep peace and submit everyone equally.",
        scores: strong({ "Ethical judgment": 1, Prioritization: 2, "Long-term thinking": 1 }),
        feedback: "Avoiding conflict can feel kind, but it may be unfair to contributors."
      },
      {
        id: "D",
        label: "Let the loudest members decide",
        detail: "Follow the strongest opinions to finish quickly.",
        scores: strong({ "Ethical judgment": 0, "Evidence use": 0, Prioritization: 1 }),
        feedback: "Volume is not a fair decision rule."
      }
    ]
  },
  {
    id: "dm-09",
    domain: "Bias",
    title: "First Impression",
    scenario:
      "A new teammate gave a weak first presentation. Later, their written plan is detailed and thoughtful. Some people still dismiss them because of the presentation.",
    prompt: "What is the best judgment?",
    options: [
      {
        id: "A",
        label: "Evaluate the new evidence directly",
        detail: "Judge the written plan on its merits and update your view of the teammate.",
        scores: strong({ "Evidence use": 4, "Ethical judgment": 4, Adaptability: 4, "Long-term thinking": 3 }),
        feedback: "Strong: it resists anchoring on one weak first impression."
      },
      {
        id: "B",
        label: "Trust the first impression",
        detail: "Assume the weak presentation revealed their true ability.",
        scores: strong({ "Evidence use": 0, Adaptability: 0, "Ethical judgment": 1 }),
        feedback: "This is anchoring bias: one early signal overwhelms later evidence."
      },
      {
        id: "C",
        label: "Praise the plan but avoid giving responsibility",
        detail: "Acknowledge the work while still keeping them away from important tasks.",
        scores: strong({ "Evidence use": 2, "Ethical judgment": 2, Adaptability: 1 }),
        feedback: "This updates halfway, but it may still punish someone for an old signal."
      },
      {
        id: "D",
        label: "Give them full control immediately",
        detail: "Overcorrect by making them the project lead.",
        scores: strong({ "Risk calibration": 1, "Evidence use": 2, Adaptability: 2 }),
        feedback: "Updating beliefs is good, but one strong document does not prove every leadership skill."
      }
    ]
  },
  {
    id: "dm-10",
    domain: "Tradeoffs",
    title: "Public Apology",
    scenario:
      "Your team released incorrect information. It was an honest mistake, but people are already sharing it. You can delete it quietly, post a correction, or wait until you know every detail.",
    prompt: "What is the strongest response?",
    options: [
      {
        id: "A",
        label: "Correct quickly and transparently",
        detail: "Post a clear correction, explain what changed, and say you are checking any remaining details.",
        scores: strong({ "Ethical judgment": 4, "Risk calibration": 4, "Evidence use": 3, "Long-term thinking": 4 }),
        feedback: "Excellent: it reduces harm, preserves trust, and avoids pretending certainty."
      },
      {
        id: "B",
        label: "Delete quietly",
        detail: "Remove the post and hope the issue fades.",
        scores: strong({ "Ethical judgment": 1, "Risk calibration": 1, "Long-term thinking": 0 }),
        feedback: "This may look like hiding the mistake and can damage trust."
      },
      {
        id: "C",
        label: "Wait for complete certainty",
        detail: "Avoid saying anything until every detail is verified.",
        scores: strong({ "Evidence use": 3, Prioritization: 1, "Risk calibration": 1 }),
        feedback: "Accuracy matters, but delay can let misinformation spread."
      },
      {
        id: "D",
        label: "Blame the source",
        detail: "Say the original source was wrong and move on.",
        scores: strong({ "Ethical judgment": 0, "Long-term thinking": 0 }),
        feedback: "Blame-shifting does not repair the public error."
      }
    ]
  },
  {
    id: "dm-11",
    domain: "Planning",
    title: "Ambiguous Goal",
    scenario:
      "A supervisor asks for a 'strong analysis' by Friday but gives no criteria. You could start immediately, ask clarifying questions, or produce the longest report possible.",
    prompt: "What is the best first step?",
    options: [
      {
        id: "A",
        label: "Clarify success criteria early",
        detail: "Ask for the decision the analysis should support, the audience, and what would make it useful.",
        scores: strong({ "Evidence use": 4, Prioritization: 4, "Long-term thinking": 4, Adaptability: 3 }),
        feedback: "Strong: it prevents wasted effort and aligns the work with the real decision."
      },
      {
        id: "B",
        label: "Start writing immediately",
        detail: "Show momentum and decide the structure yourself.",
        scores: strong({ Prioritization: 2, "Risk calibration": 1 }),
        feedback: "Momentum helps, but unclear criteria can make fast work miss the mark."
      },
      {
        id: "C",
        label: "Make it as long as possible",
        detail: "Assume depth means more pages.",
        scores: strong({ Prioritization: 0, "Evidence use": 1 }),
        feedback: "Length is not the same as usefulness."
      },
      {
        id: "D",
        label: "Wait until Thursday",
        detail: "Delay until the task feels clearer.",
        scores: strong({ Prioritization: 0, "Risk calibration": 0 }),
        feedback: "Waiting rarely resolves ambiguity by itself."
      }
    ]
  },
  {
    id: "dm-12",
    domain: "Adaptability",
    title: "New Information",
    scenario:
      "Halfway through a project, new data shows your original idea is less effective than expected. You already defended the idea publicly.",
    prompt: "What should you do?",
    options: [
      {
        id: "A",
        label: "Update the plan and explain why",
        detail: "Acknowledge the new data, revise the plan, and frame the change as better decision-making.",
        scores: strong({ Adaptability: 4, "Evidence use": 4, "Ethical judgment": 3, "Long-term thinking": 4 }),
        feedback: "Excellent: changing your mind with evidence is a strength, not a weakness."
      },
      {
        id: "B",
        label: "Defend the original idea",
        detail: "Stay consistent because changing position may look bad.",
        scores: strong({ Adaptability: 0, "Evidence use": 0, "Long-term thinking": 1 }),
        feedback: "This protects ego more than outcome."
      },
      {
        id: "C",
        label: "Hide the data",
        detail: "Avoid confusion by not mentioning the new results.",
        scores: strong({ "Ethical judgment": 0, "Evidence use": 0, "Risk calibration": 0 }),
        feedback: "Suppressing evidence is a serious decision failure."
      },
      {
        id: "D",
        label: "Abandon everything",
        detail: "Assume the whole project is invalid.",
        scores: strong({ Adaptability: 2, "Risk calibration": 1, Prioritization: 1 }),
        feedback: "Some pivoting is needed, but total abandonment may be excessive."
      }
    ]
  },
  {
    id: "dm-13",
    domain: "Resource Allocation",
    title: "Limited Budget",
    scenario:
      "A club has money for either better equipment used by everyone or a special event that will attract attention. The event is exciting, but the equipment solves repeated problems.",
    prompt: "What is the best decision method?",
    options: [
      {
        id: "A",
        label: "Compare lasting value and participation impact",
        detail: "Estimate who benefits, how often, and whether the event creates benefits beyond one day.",
        scores: strong({ "Evidence use": 4, Prioritization: 4, "Long-term thinking": 4, "Ethical judgment": 3 }),
        feedback: "Strong: it weighs excitement against durable value and fairness."
      },
      {
        id: "B",
        label: "Choose the event",
        detail: "Attention will make the club look active.",
        scores: strong({ Prioritization: 1, "Long-term thinking": 1 }),
        feedback: "Visibility can help, but it may not solve the real repeated problem."
      },
      {
        id: "C",
        label: "Choose equipment automatically",
        detail: "Practical investments are always better.",
        scores: strong({ "Evidence use": 2, Prioritization: 3, "Long-term thinking": 3 }),
        feedback: "Probably strong, but 'always' thinking can miss strategic event value."
      },
      {
        id: "D",
        label: "Split the budget evenly",
        detail: "Give each option half to avoid conflict.",
        scores: strong({ Prioritization: 1, "Risk calibration": 2 }),
        feedback: "Splitting can be fair-looking but ineffective if neither option gets enough."
      }
    ]
  },
  {
    id: "dm-14",
    domain: "Information Quality",
    title: "Impressive Graph",
    scenario:
      "A graph strongly supports a proposal, but the sample size is tiny and the y-axis is cropped. The presenter is confident and persuasive.",
    prompt: "What is the best judgment?",
    options: [
      {
        id: "A",
        label: "Question the graph before accepting the claim",
        detail: "Ask for sample size, full axis view, and whether the pattern holds in a larger dataset.",
        scores: strong({ "Evidence use": 4, "Risk calibration": 4, Prioritization: 3 }),
        feedback: "Excellent: confidence and visual impact are not substitutes for data quality."
      },
      {
        id: "B",
        label: "Accept it because the graph is clear",
        detail: "Treat the visual as strong evidence.",
        scores: strong({ "Evidence use": 1, "Risk calibration": 1 }),
        feedback: "A graph can be clear and still misleading."
      },
      {
        id: "C",
        label: "Reject it because all graphs can mislead",
        detail: "Assume the claim is false.",
        scores: strong({ "Evidence use": 1, "Risk calibration": 2 }),
        feedback: "Skepticism is useful, but automatic rejection is also weak reasoning."
      },
      {
        id: "D",
        label: "Focus on the presenter",
        detail: "Decide based on whether the presenter seems trustworthy.",
        scores: strong({ "Evidence use": 1, "Ethical judgment": 2 }),
        feedback: "Trust matters, but the evidence still needs inspection."
      }
    ]
  },
  {
    id: "dm-15",
    domain: "Conflict",
    title: "Two Teammates Disagree",
    scenario:
      "Two teammates propose opposite strategies. One is faster but fragile; the other is slower but reliable. They start arguing personally.",
    prompt: "What should you do as the decision lead?",
    options: [
      {
        id: "A",
        label: "Move from personalities to criteria",
        detail: "Define success criteria, compare strategies against deadline and failure cost, then choose or hybridize.",
        scores: strong({ Prioritization: 4, "Risk calibration": 4, "Ethical judgment": 3, "Evidence use": 4, Adaptability: 3 }),
        feedback: "Strong: it de-escalates and turns disagreement into useful comparison."
      },
      {
        id: "B",
        label: "Pick the louder teammate",
        detail: "Choose the person who seems more confident.",
        scores: strong({ "Evidence use": 0, "Ethical judgment": 1, Prioritization: 1 }),
        feedback: "Confidence is not the same as correctness."
      },
      {
        id: "C",
        label: "Avoid deciding",
        detail: "Let them keep debating until one gives in.",
        scores: strong({ Prioritization: 0, "Ethical judgment": 1 }),
        feedback: "Avoidance lets conflict consume time and morale."
      },
      {
        id: "D",
        label: "Choose the slower option automatically",
        detail: "Reliability is always more important.",
        scores: strong({ "Risk calibration": 3, Prioritization: 2, Adaptability: 1 }),
        feedback: "Reliability matters, but deadline context still needs analysis."
      }
    ]
  },
  {
    id: "dm-16",
    domain: "Long-Term Thinking",
    title: "Small Lie",
    scenario:
      "You can slightly exaggerate your role in a project. It would probably help you get an opportunity, and no one is likely to check.",
    prompt: "What is the best decision?",
    options: [
      {
        id: "A",
        label: "Describe your role accurately but strongly",
        detail: "Emphasize real contributions without overstating ownership.",
        scores: strong({ "Ethical judgment": 4, "Long-term thinking": 4, "Risk calibration": 4 }),
        feedback: "Excellent: it protects trust while still advocating for yourself."
      },
      {
        id: "B",
        label: "Exaggerate a little",
        detail: "Use the advantage because the risk seems low.",
        scores: strong({ "Ethical judgment": 0, "Long-term thinking": 1, "Risk calibration": 1 }),
        feedback: "Low detection risk is not the same as good judgment."
      },
      {
        id: "C",
        label: "Undersell yourself",
        detail: "Avoid any risk by saying very little.",
        scores: strong({ "Ethical judgment": 3, Prioritization: 1, "Long-term thinking": 2 }),
        feedback: "Honesty is good, but unnecessary underselling is not required."
      },
      {
        id: "D",
        label: "Let someone else describe it",
        detail: "Avoid responsibility for the wording.",
        scores: strong({ "Ethical judgment": 2, Prioritization: 1 }),
        feedback: "Delegating the description does not remove your responsibility for accuracy."
      }
    ]
  },
  {
    id: "dm-17",
    domain: "Uncertainty",
    title: "No Perfect Option",
    scenario:
      "You must choose a presentation topic. Topic A is safer but common. Topic B is original but harder to research. Topic C is interesting but only loosely fits the rubric.",
    prompt: "How should you choose?",
    options: [
      {
        id: "A",
        label: "Score each topic against the rubric and risk",
        detail: "Compare fit, originality, research feasibility, and time risk before choosing.",
        scores: strong({ "Evidence use": 4, "Risk calibration": 4, Prioritization: 4, "Long-term thinking": 3 }),
        feedback: "Strong: it treats uncertainty as something to structure, not guess through."
      },
      {
        id: "B",
        label: "Choose the most original topic",
        detail: "Originality will stand out.",
        scores: strong({ Adaptability: 2, "Risk calibration": 1, Prioritization: 2 }),
        feedback: "Originality helps only if feasibility and rubric fit are good enough."
      },
      {
        id: "C",
        label: "Choose the safest topic",
        detail: "Avoid risk and do the common option.",
        scores: strong({ "Risk calibration": 2, Prioritization: 2, "Long-term thinking": 2 }),
        feedback: "Safe can be smart, but automatic safety may leave value on the table."
      },
      {
        id: "D",
        label: "Choose the interesting loose-fit topic",
        detail: "Interest matters most for motivation.",
        scores: strong({ Prioritization: 1, "Risk calibration": 1 }),
        feedback: "Motivation matters, but ignoring the rubric is a predictable failure mode."
      }
    ]
  },
  {
    id: "dm-18",
    domain: "Delegation",
    title: "Uneven Skill Levels",
    scenario:
      "Your team includes one expert and three learners. Giving all hard tasks to the expert is fastest, but the learners need practice.",
    prompt: "What is the best plan?",
    options: [
      {
        id: "A",
        label: "Pair speed with learning",
        detail: "Let the expert handle the riskiest part while pairing learners on meaningful lower-risk tasks.",
        scores: strong({ Prioritization: 4, "Risk calibration": 4, "Ethical judgment": 3, "Long-term thinking": 4, Adaptability: 3 }),
        feedback: "Excellent: it balances delivery with team development."
      },
      {
        id: "B",
        label: "Give everything hard to the expert",
        detail: "Maximize short-term quality.",
        scores: strong({ Prioritization: 3, "Long-term thinking": 1, "Risk calibration": 2 }),
        feedback: "Fast, but it creates dependency and limits learning."
      },
      {
        id: "C",
        label: "Give hard tasks to learners only",
        detail: "Force growth through challenge.",
        scores: strong({ "Risk calibration": 0, Prioritization: 1, "Long-term thinking": 2 }),
        feedback: "Challenge without support can damage both outcome and morale."
      },
      {
        id: "D",
        label: "Randomly assign tasks",
        detail: "Avoid favoritism by using chance.",
        scores: strong({ "Ethical judgment": 2, Prioritization: 0, "Risk calibration": 0 }),
        feedback: "Randomness may look fair but ignores skill, risk, and learning goals."
      }
    ]
  },
  {
    id: "dm-19",
    domain: "Accountability",
    title: "Your Mistake",
    scenario:
      "You realize you made an error that delayed the team. Nobody has noticed yet, and you can quietly fix part of it.",
    prompt: "What should you do?",
    options: [
      {
        id: "A",
        label: "Own it and present a repair plan",
        detail: "Tell the team what happened, what is affected, and what you will do to reduce the damage.",
        scores: strong({ "Ethical judgment": 4, "Risk calibration": 4, "Long-term thinking": 4, Prioritization: 3 }),
        feedback: "Strong: accountability plus repair builds more trust than concealment."
      },
      {
        id: "B",
        label: "Fix what you can quietly",
        detail: "Avoid distracting people unless they notice.",
        scores: strong({ "Ethical judgment": 1, "Risk calibration": 2, Prioritization: 2 }),
        feedback: "Partial repair helps, but hiding relevant delay risk can hurt the team."
      },
      {
        id: "C",
        label: "Blame unclear instructions",
        detail: "Shift responsibility to the process.",
        scores: strong({ "Ethical judgment": 0, "Long-term thinking": 0 }),
        feedback: "This protects ego at the expense of trust and learning."
      },
      {
        id: "D",
        label: "Announce it dramatically",
        detail: "Apologize repeatedly and focus on how bad you feel.",
        scores: strong({ "Ethical judgment": 2, Prioritization: 1 }),
        feedback: "Owning mistakes matters, but the team also needs a calm repair plan."
      }
    ]
  },
  {
    id: "dm-20",
    domain: "Complex Systems",
    title: "Fixing a Rule",
    scenario:
      "A school rule intended to reduce lateness is making students skip entire periods when they are a few minutes late. The rule solved one problem and created another.",
    prompt: "What is the strongest policy response?",
    options: [
      {
        id: "A",
        label: "Identify incentives and test a revision",
        detail: "Analyze why behavior changed, then pilot a rule that discourages lateness without encouraging full absence.",
        scores: strong({ "Evidence use": 4, "Risk calibration": 4, Adaptability: 4, "Long-term thinking": 4 }),
        feedback: "Excellent systems thinking: it looks at incentives, not just intentions."
      },
      {
        id: "B",
        label: "Make the punishment harsher",
        detail: "Increase consequences for skipping.",
        scores: strong({ "Risk calibration": 1, "Evidence use": 1, Adaptability: 1 }),
        feedback: "Harsher rules may create more avoidance if incentives are still wrong."
      },
      {
        id: "C",
        label: "Remove all lateness rules",
        detail: "Avoid unintended consequences by removing enforcement.",
        scores: strong({ Adaptability: 2, "Risk calibration": 1, Prioritization: 1 }),
        feedback: "This may overcorrect and reintroduce the original problem."
      },
      {
        id: "D",
        label: "Ignore the skipping issue",
        detail: "Focus only on the reduced lateness statistic.",
        scores: strong({ "Evidence use": 0, "Ethical judgment": 1, "Long-term thinking": 0 }),
        feedback: "Optimizing one metric while ignoring harm is poor judgment."
      }
    ]
  },
  {
    id: "dm-21",
    domain: "Decision Speed",
    title: "Late-Breaking Choice",
    scenario:
      "You need to choose between two backup plans in ten minutes. Both are imperfect. More research would help, but the decision cannot wait.",
    prompt: "What is the best approach?",
    options: [
      {
        id: "A",
        label: "Use a quick minimum-criteria check",
        detail: "Identify the must-not-fail condition, compare the two plans on that condition, choose, and monitor.",
        scores: strong({ Prioritization: 4, "Risk calibration": 4, Adaptability: 4, "Evidence use": 3 }),
        feedback: "Strong: under time pressure, good criteria beat endless analysis."
      },
      {
        id: "B",
        label: "Keep researching",
        detail: "Delay as long as possible to reduce uncertainty.",
        scores: strong({ "Evidence use": 3, Prioritization: 0, "Risk calibration": 1 }),
        feedback: "More information is useful only if it arrives before the decision window closes."
      },
      {
        id: "C",
        label: "Choose randomly",
        detail: "Both are imperfect, so chance is fair.",
        scores: strong({ Prioritization: 1, "Evidence use": 0, "Risk calibration": 1 }),
        feedback: "Random choice ignores whatever evidence you already have."
      },
      {
        id: "D",
        label: "Choose the familiar plan",
        detail: "Pick what you have used before.",
        scores: strong({ "Risk calibration": 2, "Evidence use": 1, Prioritization: 2 }),
        feedback: "Familiarity can reduce execution risk, but it still needs a criteria check."
      }
    ]
  },
  {
    id: "dm-22",
    domain: "Social Pressure",
    title: "Popular but Weak Idea",
    scenario:
      "The group likes an idea because it is exciting, but your analysis shows it misses the core requirement. Rejecting it may disappoint people.",
    prompt: "What should you do?",
    options: [
      {
        id: "A",
        label: "Name the requirement gap and offer a salvage path",
        detail: "Explain the mismatch clearly and suggest adapting the exciting idea to meet the requirement.",
        scores: strong({ "Evidence use": 4, "Ethical judgment": 3, Prioritization: 4, Adaptability: 4 }),
        feedback: "Excellent: it protects the standard without dismissing the group's energy."
      },
      {
        id: "B",
        label: "Go along with the group",
        detail: "Keep morale high and hope the evaluator likes the idea.",
        scores: strong({ Prioritization: 0, "Risk calibration": 1, "Evidence use": 1 }),
        feedback: "Morale matters, but ignoring a core requirement is a major risk."
      },
      {
        id: "C",
        label: "Shut the idea down bluntly",
        detail: "Tell them it is wrong and move on.",
        scores: strong({ Prioritization: 3, "Ethical judgment": 1, Adaptability: 1 }),
        feedback: "You may be right on content, but poor handling can reduce cooperation."
      },
      {
        id: "D",
        label: "Say nothing and make your own version",
        detail: "Avoid conflict by quietly changing the final product.",
        scores: strong({ "Ethical judgment": 1, Adaptability: 2 }),
        feedback: "Secretly changing direction damages trust."
      }
    ]
  },
  {
    id: "dm-23",
    domain: "Learning",
    title: "Repeated Failure",
    scenario:
      "You tried the same study strategy twice and performed below expectations both times. You feel unlucky because the test topics were unusual.",
    prompt: "What is the best next decision?",
    options: [
      {
        id: "A",
        label: "Run an error review and change strategy",
        detail: "Analyze missed questions, identify pattern of weakness, and test a new study method.",
        scores: strong({ "Evidence use": 4, Adaptability: 4, "Long-term thinking": 4, Prioritization: 3 }),
        feedback: "Strong: repeated outcomes deserve a process change, not just a luck explanation."
      },
      {
        id: "B",
        label: "Use the same strategy harder",
        detail: "Increase effort without changing the method.",
        scores: strong({ Adaptability: 0, "Evidence use": 1, Prioritization: 2 }),
        feedback: "More effort helps only if the method addresses the real weakness."
      },
      {
        id: "C",
        label: "Blame unusual topics",
        detail: "Assume the result was not meaningful.",
        scores: strong({ "Evidence use": 0, Adaptability: 0 }),
        feedback: "Luck may play a role, but two similar outcomes are evidence."
      },
      {
        id: "D",
        label: "Quit the subject",
        detail: "Conclude you are not suited for it.",
        scores: strong({ "Risk calibration": 0, "Long-term thinking": 1 }),
        feedback: "A strategy failure is not the same as an ability limit."
      }
    ]
  },
  {
    id: "dm-24",
    domain: "Boundaries",
    title: "Helping Too Much",
    scenario:
      "A friend asks for help every night before deadlines. You want to be kind, but your own work is suffering and they are not planning earlier.",
    prompt: "What is the best decision?",
    options: [
      {
        id: "A",
        label: "Set a boundary and offer structured support",
        detail: "Help at planned times, encourage earlier questions, and protect your own work blocks.",
        scores: strong({ "Ethical judgment": 4, Prioritization: 4, "Long-term thinking": 4, "Risk calibration": 3 }),
        feedback: "Excellent: kindness without boundaries becomes unsustainable."
      },
      {
        id: "B",
        label: "Keep helping every time",
        detail: "Friendship means being available.",
        scores: strong({ "Ethical judgment": 2, Prioritization: 0, "Long-term thinking": 1 }),
        feedback: "Generosity is good, but this pattern harms both your work and their independence."
      },
      {
        id: "C",
        label: "Stop responding completely",
        detail: "Protect yourself by cutting off help.",
        scores: strong({ Prioritization: 3, "Ethical judgment": 1, Adaptability: 1 }),
        feedback: "A boundary is needed, but a sudden cutoff may be unnecessarily harsh."
      },
      {
        id: "D",
        label: "Do their work quickly",
        detail: "Save time by finishing it for them.",
        scores: strong({ "Ethical judgment": 0, "Long-term thinking": 0, Prioritization: 1 }),
        feedback: "This creates integrity problems and prevents learning."
      }
    ]
  },
  {
    id: "dm-25",
    domain: "Hidden Assumptions",
    title: "The Easy Explanation",
    scenario:
      "A project failed after one person joined late. Several teammates blame that person. You notice the timeline was already slipping before they joined.",
    prompt: "What is the strongest reasoning move?",
    options: [
      {
        id: "A",
        label: "Check the timeline before assigning blame",
        detail: "Separate correlation from cause and identify where delays actually began.",
        scores: strong({ "Evidence use": 4, "Ethical judgment": 4, "Risk calibration": 3, "Long-term thinking": 3 }),
        feedback: "Strong: it resists scapegoating and looks for the real system failure."
      },
      {
        id: "B",
        label: "Blame the late joiner",
        detail: "The failure happened after they joined, so they likely caused it.",
        scores: strong({ "Evidence use": 0, "Ethical judgment": 0 }),
        feedback: "That is a classic correlation-causation mistake."
      },
      {
        id: "C",
        label: "Avoid the issue",
        detail: "Do not discuss blame or timeline.",
        scores: strong({ "Ethical judgment": 1, Adaptability: 1, "Long-term thinking": 1 }),
        feedback: "Avoidance may preserve comfort but prevents learning."
      },
      {
        id: "D",
        label: "Blame everyone equally",
        detail: "Shared blame feels fair.",
        scores: strong({ "Evidence use": 1, "Ethical judgment": 2 }),
        feedback: "Equal blame can be unfair if the evidence points to specific process failures."
      }
    ]
  },
  {
    id: "dm-26",
    domain: "Strategy",
    title: "Short-Term Reward",
    scenario:
      "You can get a quick win by choosing a simple project, or choose a harder project that teaches skills you will need next year. The harder project has moderate failure risk.",
    prompt: "What is the best decision process?",
    options: [
      {
        id: "A",
        label: "Balance learning value against failure cost",
        detail: "Estimate what failure would cost, what support is available, and whether the learning value is worth the risk.",
        scores: strong({ "Long-term thinking": 4, "Risk calibration": 4, Prioritization: 4, "Evidence use": 3 }),
        feedback: "Excellent: it neither avoids risk nor romanticizes difficulty."
      },
      {
        id: "B",
        label: "Always choose the harder project",
        detail: "Growth comes from maximum challenge.",
        scores: strong({ "Long-term thinking": 3, "Risk calibration": 1, Prioritization: 2 }),
        feedback: "Challenge matters, but unmanaged risk can waste the opportunity."
      },
      {
        id: "C",
        label: "Always choose the quick win",
        detail: "Success is better than risk.",
        scores: strong({ "Risk calibration": 2, "Long-term thinking": 1 }),
        feedback: "Quick wins are useful, but automatic safety can limit growth."
      },
      {
        id: "D",
        label: "Choose based on mood",
        detail: "Pick whatever feels motivating that day.",
        scores: strong({ "Evidence use": 0, Prioritization: 0 }),
        feedback: "Motivation is a factor, but mood alone is unstable."
      }
    ]
  },
  {
    id: "dm-27",
    domain: "Communication",
    title: "Bad News Timing",
    scenario:
      "You discover a serious project risk right before a meeting. You do not yet know the full solution, but the team will make decisions in that meeting.",
    prompt: "What should you do?",
    options: [
      {
        id: "A",
        label: "Share the risk and what is still unknown",
        detail: "Explain the risk, confidence level, likely impact, and what needs investigation.",
        scores: strong({ "Risk calibration": 4, "Ethical judgment": 4, "Evidence use": 3, Adaptability: 4 }),
        feedback: "Strong: decisions should not proceed as if the risk does not exist."
      },
      {
        id: "B",
        label: "Wait until you have a perfect solution",
        detail: "Avoid worrying people before you can fix it.",
        scores: strong({ "Ethical judgment": 2, "Risk calibration": 1, Prioritization: 1 }),
        feedback: "A perfect solution may come too late for the meeting's decision."
      },
      {
        id: "C",
        label: "Announce disaster",
        detail: "Warn everyone in the strongest terms.",
        scores: strong({ "Risk calibration": 1, "Evidence use": 1 }),
        feedback: "Overstating uncertainty can create panic and reduce trust."
      },
      {
        id: "D",
        label: "Mention it vaguely",
        detail: "Say there may be an issue but avoid details.",
        scores: strong({ "Evidence use": 1, "Ethical judgment": 2 }),
        feedback: "Vague warnings are hard to use. The team needs enough structure to act."
      }
    ]
  },
  {
    id: "dm-28",
    domain: "Decision Review",
    title: "Good Outcome, Bad Process",
    scenario:
      "Your team made a rushed decision with little evidence, but it happened to work out well. Some people say this proves the method was good.",
    prompt: "What is the best conclusion?",
    options: [
      {
        id: "A",
        label: "Separate outcome quality from process quality",
        detail: "Acknowledge the good result while identifying which parts of the process were risky.",
        scores: strong({ "Evidence use": 4, "Risk calibration": 4, "Long-term thinking": 4 }),
        feedback: "Excellent: lucky success should not teach bad habits."
      },
      {
        id: "B",
        label: "Repeat the same rushed method",
        detail: "The result proves it works.",
        scores: strong({ "Evidence use": 0, "Risk calibration": 0, "Long-term thinking": 0 }),
        feedback: "This is outcome bias: judging process only by result."
      },
      {
        id: "C",
        label: "Ignore the good result",
        detail: "Only process matters.",
        scores: strong({ "Evidence use": 2, "Risk calibration": 3 }),
        feedback: "Process matters, but outcomes can still provide useful information."
      },
      {
        id: "D",
        label: "Credit the boldest person",
        detail: "Reward the person who pushed the decision.",
        scores: strong({ "Evidence use": 0, "Ethical judgment": 1 }),
        feedback: "Boldness and decision quality are not the same."
      }
    ]
  },
  {
    id: "dm-29",
    domain: "Risk Communication",
    title: "Low Probability, High Impact",
    scenario:
      "A failure is unlikely, but if it happens it would cause serious damage. Some teammates want to ignore it because the probability is low.",
    prompt: "What is the strongest response?",
    options: [
      {
        id: "A",
        label: "Plan proportionally to impact and probability",
        detail: "Estimate likelihood, impact, and prevention cost; use a lightweight safeguard if the cost is reasonable.",
        scores: strong({ "Risk calibration": 4, "Evidence use": 4, Prioritization: 4, "Long-term thinking": 4 }),
        feedback: "Strong: rare high-impact risks deserve proportionate safeguards, not panic or dismissal."
      },
      {
        id: "B",
        label: "Ignore it",
        detail: "Low probability means it is not worth attention.",
        scores: strong({ "Risk calibration": 0, "Long-term thinking": 1 }),
        feedback: "This ignores impact severity."
      },
      {
        id: "C",
        label: "Stop the project",
        detail: "Any serious possible damage is unacceptable.",
        scores: strong({ "Risk calibration": 1, Prioritization: 0 }),
        feedback: "This may overreact if safeguards are available."
      },
      {
        id: "D",
        label: "Ask someone else to decide",
        detail: "Avoid responsibility because the risk is uncomfortable.",
        scores: strong({ Prioritization: 1, "Ethical judgment": 1 }),
        feedback: "Escalation can help, but avoidance is not a decision strategy."
      }
    ]
  },
  {
    id: "dm-30",
    domain: "Integrated Judgment",
    title: "The Final Call",
    scenario:
      "You lead a project that is useful but imperfect. Launching now helps users sooner but may create confusion. Delaying improves quality but misses an important window. You have enough time for one targeted improvement.",
    prompt: "What is the best final decision?",
    options: [
      {
        id: "A",
        label: "Fix the highest-risk confusion, then launch with clear limits",
        detail: "Address the most damaging issue, communicate known limits, and plan the next update.",
        scores: strong({ "Evidence use": 4, "Risk calibration": 4, "Ethical judgment": 4, Prioritization: 4, Adaptability: 4, "Long-term thinking": 4 }),
        feedback: "Excellent integrated judgment: it balances usefulness, risk, transparency, and timing."
      },
      {
        id: "B",
        label: "Launch immediately",
        detail: "Users need it now, and imperfections can be fixed later.",
        scores: strong({ Prioritization: 2, "Risk calibration": 1, "Ethical judgment": 1 }),
        feedback: "Speed has value, but avoidable confusion can damage trust."
      },
      {
        id: "C",
        label: "Delay until it is perfect",
        detail: "Quality matters more than timing.",
        scores: strong({ "Risk calibration": 2, Prioritization: 1, Adaptability: 1 }),
        feedback: "Perfection can become a way to avoid tradeoffs."
      },
      {
        id: "D",
        label: "Add a new feature before launch",
        detail: "Make the launch more impressive.",
        scores: strong({ Prioritization: 0, "Risk calibration": 0, "Long-term thinking": 1 }),
        feedback: "Adding scope does not address the known risk."
      }
    ]
  }
];
