import { useEffect, useRef, useState } from 'react';

export default function ListenButton({ word }) {
  const activeUtterance = useRef(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const speech = window.speechSynthesis;
    // Some browsers load their voice list after the first request.
    speech?.getVoices();
    return () => {
      if (activeUtterance.current) {
        activeUtterance.current = null;
        speech.cancel();
      }
    };
  }, []);

  function speak() {
    const speech = window.speechSynthesis;
    const voice = speech?.getVoices().find(({ lang }) => /^ar(?:[-_]|$)/i.test(lang));
    if (!voice || !window.SpeechSynthesisUtterance) {
      setMessage('Pronunciation needs an Arabic voice in this browser.');
      return;
    }

    if (activeUtterance.current) {
      activeUtterance.current = null;
      speech.cancel();
    }
    setMessage('');

    const utterance = new SpeechSynthesisUtterance(word);
    utterance.voice = voice;
    utterance.lang = voice.lang;
    utterance.rate = 0.82;
    utterance.onend = () => {
      if (activeUtterance.current === utterance) activeUtterance.current = null;
    };
    utterance.onerror = () => {
      if (activeUtterance.current !== utterance) return;
      activeUtterance.current = null;
      setMessage('Pronunciation could not play. Try again.');
    };

    activeUtterance.current = utterance;
    speech.speak(utterance);
  }

  return (
    <>
      <button type="button" className="listen-button" onClick={speak}>Listen in Arabic</button>
      <p className="speech-message" role="status">{message}</p>
    </>
  );
}
