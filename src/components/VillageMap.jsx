import villageImage from '../../assets/village-trail.webp';

const locations = [
  { id: 'house', name: 'Juha’s House', pin: 'Juha’s House', x: 19.4, y: 69.2 },
  { id: 'outside', name: 'Outside Juha’s House', pin: 'Outside the house', x: 37, y: 69.7 },
  { id: 'market', name: 'Market', pin: 'Market', x: 61.4, y: 35 },
  { id: 'restaurant', name: 'Restaurant', pin: 'Restaurant', x: 83.7, y: 57.5 },
];

const firstSteps = [[21.8, 73.3], [24.1, 74.3], [26.5, 74.2], [28.9, 73.4], [31.3, 72.3], [33.8, 71.3]];
const laterSteps = [
  [39.4, 69.1], [42, 67.7], [44.4, 64.9], [46.7, 61.9], [49.6, 58.9], [53, 57.2],
  [56.4, 55.7], [59.4, 53.5], [62, 50.4], [63.5, 46.9], [62.9, 43], [61.6, 39.7],
  [61.5, 58.2], [64.6, 60.1], [68.3, 62.4], [72.1, 64], [76.1, 65.2], [80, 65.4],
];

function TrailDots({ points, dim }) {
  return (
    <div className={dim ? 'trail-dots trail-dots-later' : 'trail-dots'} aria-hidden="true">
      {points.map(([x, y]) => <span key={`${x}-${y}`} style={{ left: `${x}%`, top: `${y}%` }} />)}
    </div>
  );
}

function LocationPin({ location, status, onSelect }) {
  const { id, name, pin, x, y } = location;
  const className = `map-pin map-pin-${id} map-pin-${status}`;
  const style = { left: `${x}%`, top: `${y}%` };
  const marker = (
    <>
      <span className="map-symbol" aria-hidden="true">{status === 'complete' ? '✓' : ''}</span>
      <span className="map-pin-name">{pin}</span>
    </>
  );

  if (status === 'later') return <span className={className} style={style} aria-hidden="true">{marker}</span>;

  return (
    <button type="button" className={className} style={style} aria-label={name} onClick={() => onSelect(id)}>
      {marker}
    </button>
  );
}

export default function VillageMap({ houseComplete, outsideComplete, onSelect }) {
  const status = {
    house: houseComplete ? 'complete' : 'open',
    outside: outsideComplete ? 'complete' : 'next',
    market: 'later',
    restaurant: 'later',
  };
  const captions = { complete: 'Stop cleared', open: 'Available', next: 'Next stop', later: 'Later stop' };

  return (
    <section aria-labelledby="map-title">
      <div className="intro chapter-intro">
        <div>
          <p className="eyebrow">Village map</p>
          <h1 id="map-title" tabIndex={-1}>The Village Trail</h1>
          <p className="story">{outsideComplete ? 'Revisit the stops you’ve explored.' : 'Follow the trail from Juha’s doorstep to the lane just outside.'}</p>
        </div>
      </div>
      <div className="play-area">
        <figure className="room-frame">
          <div className="room-scene village-map" role="group" aria-label="Map of Juha’s village">
            <img src={villageImage} width="1536" height="1024" alt="A footpath leads from a teal-doored house and its lane to a market with striped awnings and a restaurant terrace." />
            <TrailDots points={laterSteps} dim />
            <TrailDots points={firstSteps} />
            {locations.map(location => <LocationPin key={location.id} location={location} status={status[location.id]} onSelect={onSelect} />)}
          </div>
          <figcaption><span className="scene-guide" aria-hidden="true" /> Tap an available stop to visit it.</figcaption>
        </figure>
        <aside className="word-panel map-panel" aria-labelledby="map-stops-title">
          <h2 id="map-stops-title">Trail stops</h2>
          <ol className="map-stop-list">
            {locations.map(({ id, name }) => {
              const details = <><strong>{name}</strong><span>{captions[status[id]]}</span></>;

              return (
                <li key={id}>
                  {status[id] === 'later' ? (
                    <div className="map-stop map-stop-later">{details}</div>
                  ) : (
                    <button type="button" className={`map-stop map-stop-${status[id]}`} onClick={() => onSelect(id)}>{details}</button>
                  )}
                </li>
              );
            })}
          </ol>
        </aside>
      </div>
    </section>
  );
}
