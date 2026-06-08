import type { TestDefinition } from "../types";
import { questions as testOneQuestions } from "./questions";
import { testTwoQuestions } from "./testTwoQuestions";

export const TEST_DURATION_SECONDS = 35 * 60;

export const tests: TestDefinition[] = [
  {
    id: "test-1",
    number: 1,
    title: "Test 1: Core Reasoning",
    subtitle: "Balanced baseline assessment",
    description:
      "A broad first pass across visual patterns, matrix rules, verbal abstraction, logic, spatial reasoning, memory, and timed problem solving.",
    emphasis: ["Baseline profile", "Balanced categories", "Good first attempt"],
    durationSeconds: TEST_DURATION_SECONDS,
    questions: testOneQuestions
  },
  {
    id: "test-2",
    number: 2,
    title: "Test 2: Advanced Reasoning",
    subtitle: "Fresh parallel form",
    description:
      "A second original 40-question assessment with the same structure and scoring, using new items and more visual answer choices for spatial and matrix tasks.",
    emphasis: ["New questions", "Visual-heavy reasoning", "Compare with Test 1"],
    durationSeconds: TEST_DURATION_SECONDS,
    questions: testTwoQuestions
  }
];

export function getTestById(testId: string) {
  return tests.find((test) => test.id === testId) ?? tests[0];
}
