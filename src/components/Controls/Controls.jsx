import './style.scss';

export default function Controls({ isRunning, hasNfc, onStop }) {
    if (!hasNfc || !isRunning) return null;

    return (
        <div className="controls">
            <button
                className="controls__btn controls__btn--stop"
                onClick={onStop}
            >
                ⏹ Стоп
            </button>
        </div>
    );
}
