// Each spot is [center x, center y, width, height] in image percentages.
// Both chairs belong to the same vocabulary word.
export const houseWords = [
  { id: 'wife', name: 'Wife', arabic: 'زَوْجَةٌ', reading: 'zawja', family: true, spots: [[11.5, 59, 20, 42]] },
  { id: 'son', name: 'Son', arabic: 'اِبْنٌ', reading: 'ibn', family: true, spots: [[24.5, 76, 12, 24]] },
  { id: 'key', name: 'Key', prompt: 'A key', arabic: 'مِفْتَاحٌ', reading: 'miftāḥ', spots: [[74.3, 33, 7, 17]] },
  { id: 'cup', name: 'Cup', prompt: 'A cup', arabic: 'كُوبٌ', reading: 'kūb', spots: [[52, 53.5, 8, 8]] },
  { id: 'table', name: 'Table', prompt: 'A table', arabic: 'طَاوِلَةٌ', reading: 'ṭāwila', spots: [[60, 68, 16, 15]] },
  { id: 'chair', name: 'Chair', prompt: 'A chair', arabic: 'كُرْسِيٌّ', reading: 'kursiyy', spots: [[31, 61.5, 12, 20], [71.5, 61, 12, 25]] },
  { id: 'bed', name: 'Bed', prompt: 'A bed', arabic: 'سَرِيرٌ', reading: 'sarīr', spots: [[31, 46, 21, 15]] },
  { id: 'window', name: 'Window', prompt: 'A window', arabic: 'نَافِذَةٌ', reading: 'nāfidha', spots: [[52.5, 25.5, 29, 31]] },
  { id: 'door', name: 'Door', prompt: 'A door', arabic: 'بَابٌ', reading: 'bāb', spots: [[88, 40, 16, 48]] },
  { id: 'carpet', name: 'Carpet', prompt: 'A carpet', arabic: 'سَجَّادَةٌ', reading: 'sajjāda', spots: [[58, 88, 51, 18]] },
];

const otherFamilyTerms = ['أُمٌّ', 'أَخٌ', 'أُخْتٌ', 'بِنْتٌ', 'عَمٌّ'];

function shuffle(choices) {
  const result = [...choices];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export function makeChoices(word) {
  const distractors = houseWords
    .filter(other => other.id !== word.id && other.family === word.family)
    .map(other => other.arabic);

  if (word.family) distractors.push(...otherFamilyTerms);
  return shuffle([word.arabic, ...shuffle(distractors).slice(0, 4)]);
}

export function practiceLabel(name, learned) {
  return learned ? `${name}, learned. Review word.` : name;
}
