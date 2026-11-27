import { useEffect, useState } from 'react';
import QuizCard from './components/QuizCard.jsx';
import ResetRoomDialog from './components/ResetRoomDialog.jsx';
import RoomScene from './components/RoomScene.jsx';
import WordPanel from './components/WordPanel.jsx';
import { houseWords, makeChoices } from './houseWords.js';
import { clearLearnedWords, progressPrefix, readLearnedWords, saveLearnedWord } from './progress.js';

export default function App() {
  const [learned, setLearned] = useState(readLearnedWords);
  const [card, setCard] = useState(null);
  const [confirmingReset, setConfirmingReset] = useState(false);
  const complete = learned.size === houseWords.length;

  useEffect(() => {
    function syncProgress(event) {
      if (event.key === null || event.key.startsWith(progressPrefix)) {
        setLearned(readLearnedWords());
      }
    }

    window.addEventListener('storage', syncProgress);
    return () => window.removeEventListener('storage', syncProgress);
  }, []);

  function openCard(word) {
    const choices = learned.has(word.id) ? null : makeChoices(word);
    setCard({ word, choices });
  }

  function learnWord(id) {
    const saved = readLearnedWords();
    const earnedPoint = !learned.has(id) && !saved.has(id);
    saveLearnedWord(id);
    setLearned(previous => new Set([...previous, ...saved, id]));
    return earnedPoint;
  }

  function resetRoom() {
    clearLearnedWords();
    setLearned(new Set());
  }

  return (
    <>
      <header className="site-header">
        <div className="shell header-inner">
          <a className="brand" href="index.html">
            <span className="brand-mark" aria-hidden="true"><span>✦</span></span> Juha’s Treasure Trail
          </a>
          <a className="classic-link" href="classic.html">Original trail <span aria-hidden="true">↗</span></a>
        </div>
      </header>

      <main className="shell">
        <section className="intro" aria-labelledby="room-title">
          <div>
            <p className="eyebrow"><span aria-hidden="true">✦</span> Stop 1</p>
            <h1 id="room-title">Juha’s House</h1>
            <p className="story">Juha is getting ready for the market. Explore his house and name what you find in Arabic.</p>
          </div>
          <div className="score" id="score" data-complete={complete ? '' : undefined} aria-live="polite" aria-atomic="true">
            <span className="score-label">Score</span>
            <span className="score-total">
              <strong id="score-value">{learned.size}</strong>
              <span className="score-target">/ {houseWords.length}</span>
            </span>
          </div>
        </section>

        <div className="play-area">
          <RoomScene words={houseWords} learned={learned} onSelect={openCard} />
          <WordPanel words={houseWords} learned={learned} onSelect={openCard} onReset={() => setConfirmingReset(true)} />
        </div>
      </main>

      {card && <QuizCard {...card} onCorrect={learnWord} onClose={() => setCard(null)} />}
      {confirmingReset && <ResetRoomDialog onReset={resetRoom} onClose={() => setConfirmingReset(false)} />}
    </>
  );
}
