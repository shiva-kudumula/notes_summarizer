const LIMIT = 12000;

// Rank overlapping passages by distinct question terms. Restore document order for the prompt.
function passages(text, question) {
  if (text.length <= LIMIT) return text;
  const words = (value) =>
    new Set(value.toLowerCase().match(/[\p{L}\p{N}]{3,}/gu) || []);
  const terms = words(question);
  const chunks = [];
  for (let start = 0; start < text.length; start += 1800) {
    const part = text.slice(start, start + 1998);
    const score = [...words(part)].filter((word) => terms.has(word)).length;
    chunks.push({ part, start, score });
    if (start + 1998 >= text.length) break;
  }
  return chunks
    .sort((a, b) => b.score - a.score)
    .slice(0, 6)
    .sort((a, b) => a.start - b.start)
    .map((c) => c.part)
    .join("\n\n");
}

function grade(questions, answers) {
  if (!answers || typeof answers !== "object" || Array.isArray(answers))
    return null;
  for (const [key, value] of Object.entries(answers)) {
    if (!/^(0|[1-9]\d*)$/.test(key) || !questions[key]?.options.includes(value))
      return null;
  }
  return questions.reduce(
    (score, q, i) => score + Number(answers[i] === q.answer),
    0,
  );
}
module.exports = { grade, passages, LIMIT };
