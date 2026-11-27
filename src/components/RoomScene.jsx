import houseImage from '../../assets/juhas-house-v2.webp';
import { practiceLabel } from '../houseWords.js';

function Hotspot({ name, label, rect, learned, onClick }) {
  const [x, y, width, height] = rect;

  return (
    <button
      type="button"
      className={learned ? 'hotspot learned' : 'hotspot'}
      style={{ left: `${x}%`, top: `${y}%`, width: `max(44px, ${width}%)`, height: `max(44px, ${height}%)` }}
      aria-label={practiceLabel(label, learned)}
      onClick={onClick}
    >
      <span className="hotspot-ring" aria-hidden="true">{learned ? '✓' : ''}</span>
      <span className="hotspot-name" aria-hidden="true">{name}</span>
    </button>
  );
}

export default function RoomScene({ words, learned, onSelect }) {
  return (
    <figure className="room-frame">
      <div className="room-scene" id="room-scene" role="group" aria-label="Interactive illustration of Juha’s house">
        <img
          src={houseImage}
          width="1536"
          height="1024"
          alt="Juha’s wife and son sit together near the bed. A coffee cup sits on a table between two chairs."
        />
        {words.flatMap(word => word.spots.map((rect, index) => (
          <Hotspot
            key={`${word.id}-${index}`}
            name={word.name}
            label={word.id === 'chair' ? (index === 0 ? 'Left chair' : 'Right chair') : word.name}
            rect={rect}
            learned={learned.has(word.id)}
            onClick={() => onSelect(word)}
          />
        )))}
      </div>
      <figcaption><span className="scene-guide" aria-hidden="true" /> Tap a marked spot to open its card.</figcaption>
    </figure>
  );
}
