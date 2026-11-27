import { useLayoutEffect, useRef, useState } from 'react';
import ListenButton from './ListenButton.jsx';

export default function QuizCard({ word, choices, onCorrect, onClose, continueLabel = 'Back to the room' }) {
  const [wrongAnswers, setWrongAnswers] = useState([]);
  const [result, setResult] = useState(null);
  const dialogRef = useRef(null);
  const titleRef = useRef(null);
  const answersRef = useRef(null);
  const continueRef = useRef(null);
  const review = choices === null || result !== null;
  let feedback = result;

  if (choices === null) feedback = 'You’ve already learned this word.';
  if (!review && wrongAnswers.length) feedback = 'Try again. Choose another answer.';

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog.open) dialog.showModal();
    titleRef.current.focus();
  }, []);

  useLayoutEffect(() => {
    if (result !== null) continueRef.current.focus();
  }, [result]);

  function checkAnswer(choice) {
    if (review || wrongAnswers.includes(choice)) return;
    if (choice === word.arabic) {
      setResult(onCorrect(word.id) ? 'Correct! +1 point' : 'Correct!');
    } else {
      setWrongAnswers(previous => [...previous, choice]);
    }
  }

  function handleKeyDown(event) {
    if (review || event.altKey || event.ctrlKey || event.metaKey || event.repeat || !/^[1-5]$/.test(event.key)) return;
    event.preventDefault();
    const button = answersRef.current.children[Number(event.key) - 1];
    button.focus();
    button.click();
  }

  return (
    <dialog
      className="quiz"
      id="quiz"
      ref={dialogRef}
      aria-labelledby="card-title"
      aria-describedby="card-instruction"
      onClose={onClose}
      onKeyDown={handleKeyDown}
    >
      <div className="quiz-inner">
        <form method="dialog" className="close-form">
          <button className="close-button" aria-label="Close card">×</button>
        </form>
        <p className="eyebrow">English</p>
        <h2 id="card-title" tabIndex={-1} ref={titleRef}>{word.prompt ?? word.name}</h2>
        <p className="card-instruction" id="card-instruction">
          {review ? 'Arabic answer' : 'Say it in Arabic, then choose your answer.'}
        </p>
        {review ? (
          <div className="review" id="review">
            <span className="arabic" id="review-arabic" lang="ar" dir="rtl">{word.arabic}</span>
            <span className="reading">{word.reading}</span>
            <ListenButton word={word.arabic} />
          </div>
        ) : (
          <div className="answers" id="answers" ref={answersRef}>
            {choices.map((choice, index) => {
              const wrong = wrongAnswers.includes(choice);
              return (
                <button
                  key={choice}
                  type="button"
                  className={wrong ? 'answer wrong' : 'answer'}
                  aria-keyshortcuts={String(index + 1)}
                  aria-disabled={wrong || undefined}
                  onClick={() => checkAnswer(choice)}
                >
                  <span className="answer-number" aria-hidden="true">{index + 1}</span>
                  <span className="arabic" lang="ar" dir="rtl">{choice}</span>
                </button>
              );
            })}
          </div>
        )}
        <p className={review ? 'answer-feedback success' : 'answer-feedback'} id="answer-feedback" role="status">{feedback}</p>
        {review && (
          <form method="dialog">
            <button className="continue-button" ref={continueRef}>{continueLabel} <span aria-hidden="true">→</span></button>
          </form>
        )}
      </div>
    </dialog>
  );
}
