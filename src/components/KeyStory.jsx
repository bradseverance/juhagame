import keyStoryImage from '../../assets/the-magic-key.webp';

const dialogue = [
  {
    speaker: 'Wife',
    english: 'Joha, take this key. My friend told me that it opens a magic box. Maybe you will find this box at the market.',
    arabic: 'يَا جُحَا، خُذْ هٰذَا الْمِفْتَاحَ. أَخْبَرَتْنِي صَدِيقَتِي أَنَّهُ يَفْتَحُ صُنْدُوقًا سِحْرِيًّا. لَعَلَّكَ تَجِدُ هٰذَا الصُّنْدُوقَ فِي السُّوقِ.',
  },
  {
    speaker: 'Joha',
    english: 'Yes, wife. I will go now to the market.',
    arabic: 'نَعَمْ يَا زَوْجَتِي. سَأَذْهَبُ الْآنَ إِلَى السُّوقِ.',
  },
];

export default function KeyStory({ onNext }) {
  return (
    <section className="story-page" aria-labelledby="story-title">
      <div className="intro chapter-intro">
        <div>
          <p className="eyebrow">Juha’s House</p>
          <h1 id="story-title" tabIndex={-1}>The Magic Key</h1>
        </div>
      </div>
      <div className="room-frame story-art">
        <img src={keyStoryImage} width="1536" height="1024" alt="Juha’s wife hands him a brass key in their sunlit home." />
      </div>
      <div className="dialogue">
        {dialogue.map(({ speaker, english, arabic }) => (
          <article className="speech-bubble" key={speaker}>
            <h2>{speaker}</h2>
            <p>{english}</p>
            <p className="arabic" lang="ar" dir="rtl">{arabic}</p>
          </article>
        ))}
      </div>
      <div className="chapter-actions">
        <button type="button" className="chapter-button" onClick={onNext}>Next <span aria-hidden="true">→</span></button>
      </div>
    </section>
  );
}
