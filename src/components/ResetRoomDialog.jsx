import { useLayoutEffect, useRef } from 'react';

export default function ResetRoomDialog({ area, onReset, onClose }) {
  const dialogRef = useRef(null);
  const cancelRef = useRef(null);

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog.open) dialog.showModal();
    cancelRef.current.focus();
  }, []);

  function handleClose(event) {
    if (event.currentTarget.returnValue === 'reset') onReset();
    onClose();
  }

  return (
    <dialog className="quiz" ref={dialogRef} aria-labelledby="reset-title" aria-describedby="reset-description" onClose={handleClose}>
      <div className="quiz-inner">
        <h2 id="reset-title">Reset this {area}?</h2>
        <p className="card-instruction" id="reset-description">This clears the {area} score and lets you answer every card again.</p>
        <form className="reset-actions" method="dialog">
          <button ref={cancelRef} value="cancel">Keep playing</button>
          <button className="confirm-reset" value="reset">Reset {area}</button>
        </form>
      </div>
    </dialog>
  );
}
