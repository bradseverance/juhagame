import { practiceLabel } from '../houseWords.js';

export default function WordPanel({ words, learned, onSelect, onReset }) {
  return (
    <aside className="word-panel" aria-labelledby="words-title">
      <h2 id="words-title">Room words</h2>
      <p>Say the Arabic word before choosing an answer.</p>
      <ul className="word-list" id="word-list">
        {words.map(word => {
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
      <p className="completion" id="completion" role="status" hidden={learned.size !== words.length}>
        <strong>Ready for the market!</strong> You’ve learned all {words.length} words in Juha’s house.
      </p>
      <button type="button" className="room-reset" aria-haspopup="dialog" onClick={onReset}>Reset room</button>
    </aside>
  );
}
