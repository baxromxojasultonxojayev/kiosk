import './style.scss';

export default function TimerDisplay({
    activeService,
    remainingSeconds,
    isPaused,
}) {
    if (!activeService) {
        return (
            <div className="timer__idle">
                <span className="timer__idle-icon">⏱</span>
                Выберите услугу — таймер начнётся
            </div>
        );
    }

    const minutes = Math.floor(remainingSeconds / 60);
    const seconds = remainingSeconds % 60;
    const display = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

    const isWarning = remainingSeconds <= 120 && remainingSeconds > 30;
    const isCritical = remainingSeconds <= 30;

    let valueClass = 'timer__value';
    if (isPaused) valueClass += ' timer__value--paused';
    if (isCritical) valueClass += ' timer__value--critical';
    else if (isWarning) valueClass += ' timer__value--warning';

    return (
        <div className="timer">
            <div className="timer__service">
                <span className="timer__service-icon">{activeService.icon}</span>
                <span className="timer__service-name">{activeService.nameRu}</span>
            </div>

            <div className={valueClass} style={{ color: activeService.color }}>
                {display}
            </div>
            <div className="timer__label">
                {isPaused ? '⏸ Пауза' : 'Оставшееся время'}
            </div>
        </div>
    );
}
