const otherFamilyTerms = ['أُمٌّ', 'أَخٌ', 'أُخْتٌ', 'بِنْتٌ', 'عَمٌّ'];

function shuffle(choices) {
  const result = [...choices];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export function makeChoices(word, words) {
  const distractors = words
    .filter(other => other.id !== word.id && other.family === word.family && other.id !== word.omitChoice)
    .map(other => other.arabic);

  if (word.family) distractors.push(...otherFamilyTerms);
  return shuffle([word.arabic, ...shuffle(distractors).slice(0, 4)]);
}

export function practiceLabel(name, learned) {
  return learned ? `${name}, learned. Review word.` : name;
}
