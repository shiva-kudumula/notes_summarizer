const test = require("node:test");
const assert = require("node:assert/strict");
const { grade, passages, LIMIT } = require("../services/study.cjs");
const questions = [
  { options: ["one", "two"], answer: "two" },
  { options: ["red", "blue"], answer: "red" },
];
test("grade by answer key and allow skipped answers", () => {
  assert.equal(grade(questions, { 0: "two" }), 1);
  assert.equal(grade(questions, { 0: "one", 1: "blue" }), 0);
  assert.equal(grade(questions, {}), 0);
});
test("reject unknown options, extra fields and out-of-range indexes", () => {
  for (const input of [{ score: 5 }, { 0: "three" }, { 2: "red" }, null, []])
    assert.equal(grade(questions, input), null);
});
test("short sources remain intact", () =>
  assert.equal(passages("Small source", "test"), "Small source"));
test("retrieve a relevant late passage within the budget", () => {
  const result = passages(
    "first chapter ".repeat(4000) + " endosymbiosis",
    "Explain endosymbiosis",
  );
  assert.ok(result.includes("endosymbiosis"));
  assert.ok(result.length <= LIMIT);
});
