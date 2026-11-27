import { practiceLabel } from '../vocabulary.js';

export default function WordPanel({ stop, learned, onSelect, onReset, onContinue }) {
  const complete = learned.size === stop.words.length;

  return (
    <aside className="word-panel" aria-labelledby="words-title">
      <h2 id="words-title">{stop.wordsTitle}</h2>
      <p>Say the Arabic word before choosing an answer.</p>
      <ul className="word-list" id="word-list">
        {stop.words.map(word => {
          const done = learned.has(word.id);
          return (
            <li key={word.id}>
              <button
                type="button"
                className={done ? 'word-button learned' : 'word-button'}
                aria-label={practiceLabel(word.name, done)}
                onClick={() => onSelect(word)}
              >
                <span className="word-marker" aria-hidden="true">{done ? '✓' : ''}</span>
                {word.name}
              </button>
            </li>
          );
        })}
      </ul>
      <p className="completion" id="completion" role="status" hidden={!complete}>
        <strong>{stop.successTitle}</strong> {stop.successText}
      </p>
      {complete && <button type="button" className="chapter-button panel-continue" onClick={onContinue}>{stop.nextLabel}</button>}
      <button type="button" className="room-reset" aria-haspopup="dialog" onClick={onReset}>Reset {stop.area}</button>
    </aside>
  );
}
