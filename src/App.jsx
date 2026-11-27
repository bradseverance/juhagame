import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import KeyStory from './components/KeyStory.jsx';
import QuizCard from './components/QuizCard.jsx';
import ResetRoomDialog from './components/ResetRoomDialog.jsx';
import RoomScene from './components/RoomScene.jsx';
import VillageMap from './components/VillageMap.jsx';
import WordPanel from './components/WordPanel.jsx';
import { clearLearnedWords, isProgressKey, readAllProgress, readJourney, readLearnedWords, saveJourney, saveLearnedWord } from './progress.js';
import { stops } from './stops.js';
import { makeChoices } from './vocabulary.js';

function StopView({ stop, learned, mapUnlocked, onOpenMap, onSelect, onReset, onContinue }) {
  return (
    <>
      <section className="intro" aria-labelledby="room-title">
        <div>
          <div className="stop-navigation">
            <p className="eyebrow"><span aria-hidden="true">✦</span> Stop {stop.number}</p>
            {mapUnlocked && <button type="button" className="map-back" onClick={onOpenMap}>‹ Village map</button>}
          </div>
          <h1 id="room-title" tabIndex={-1}>{stop.title}</h1>
          <p className="story">{stop.intro}</p>
        </div>
        <div
          className="score"
          id="score"
          data-complete={learned.size === stop.words.length ? '' : undefined}
          aria-live="polite"
          aria-atomic="true"
        >
          <span className="score-label">Score</span>
          <span className="score-total">
            <strong id="score-value">{learned.size}</strong>
            <span className="score-target">/ {stop.words.length}</span>
          </span>
        </div>
      </section>

      <div className="play-area">
        <RoomScene stop={stop} learned={learned} onSelect={onSelect} />
        <WordPanel stop={stop} learned={learned} onSelect={onSelect} onReset={onReset} onContinue={onContinue} />
      </div>
    </>
  );
}

export default function App() {
  const [progress, setProgress] = useState(readAllProgress);
  const houseComplete = progress.house.size === stops.house.words.length;
  const outsideComplete = progress.outside.size === stops.outside.words.length;
  const [journey, setJourney] = useState(() => readJourney(houseComplete));
  const [card, setCard] = useState(null);
  const [confirmingReset, setConfirmingReset] = useState(false);
  const mainRef = useRef(null);
  const focusNewView = useRef(false);
  const stop = stops[journey.view];
  const learned = stop && progress[stop.id];
  const continueStory = stop?.id === 'house' && houseComplete && card?.choices != null;

  useEffect(() => {
    function syncProgress(event) {
      if (isProgressKey(event.key)) setProgress(readAllProgress());
    }

    window.addEventListener('storage', syncProgress);
    return () => window.removeEventListener('storage', syncProgress);
  }, []);

  useLayoutEffect(() => {
    if (!focusNewView.current) return;
    focusNewView.current = false;
    window.scrollTo(0, 0);
    mainRef.current.querySelector('h1').focus({ preventScroll: true });
  }, [journey.view]);

  function navigate(view) {
    const next = { view, mapUnlocked: journey.mapUnlocked || view === 'map' };
    focusNewView.current = true;
    setJourney(next);
    saveJourney(next);
  }

  function openCard(word) {
    const choices = learned.has(word.id) ? null : makeChoices(word, stop.words);
    setCard({ word, choices });
  }

  function closeCard() {
    setCard(null);
    if (continueStory) navigate('story');
  }

  function learnWord(id) {
    const saved = readLearnedWords(stop);
    const earnedPoint = !learned.has(id) && !saved.has(id);
    saveLearnedWord(stop, id);
    setProgress(previous => ({ ...previous, [stop.id]: new Set([...previous[stop.id], ...saved, id]) }));
    return earnedPoint;
  }

  function resetStop() {
    clearLearnedWords(stop);
    setProgress(previous => ({ ...previous, [stop.id]: new Set() }));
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

      <main className="shell" ref={mainRef}>
        {stop && (
          <StopView
            stop={stop}
            learned={learned}
            mapUnlocked={journey.mapUnlocked}
            onOpenMap={() => navigate('map')}
            onSelect={openCard}
            onReset={() => setConfirmingReset(true)}
            onContinue={() => navigate(stop.next)}
          />
        )}
        {journey.view === 'story' && <KeyStory onNext={() => navigate('map')} />}
        {journey.view === 'map' && <VillageMap houseComplete={houseComplete} outsideComplete={outsideComplete} onSelect={navigate} />}
      </main>

      {card && (
        <QuizCard
          {...card}
          onCorrect={learnWord}
          onClose={closeCard}
          continueLabel={continueStory ? 'Continue the story' : stop.id === 'outside' ? 'Back outside' : undefined}
        />
      )}
      {confirmingReset && <ResetRoomDialog area={stop.area} onReset={resetStop} onClose={() => setConfirmingReset(false)} />}
    </>
  );
}
