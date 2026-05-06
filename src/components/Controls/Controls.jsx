import './style.scss';

export default function Controls({ isRunning, isPaused, hasNfc, balance, onStop, onPause }) {
    return (
        <div className="controls">
            <button
                className={`controls__btn controls__btn--pause ${isPaused ? 'controls__btn--resumed' : ''}`}
                onClick={onPause}
                disabled={!isRunning || balance <= 0}
            >
                {isPaused ? 'Davom etish' : 'Pauza'}
            </button>
            <button
                className="controls__btn controls__btn--stop"
                onClick={onStop}
                disabled={!hasNfc}
            >
                Kartaga o'tkazish
            </button>
        </div>
    );
}
