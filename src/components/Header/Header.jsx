import { useState, useEffect } from 'react';
import './style.scss';

export default function Header({ balance = 0 }) {
    const [time, setTime] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => setTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    const formattedTime = time.toLocaleTimeString('ru-RU', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
    });

    const formattedBalance = balance.toLocaleString('ru-RU');

    return (
        <header className="header">
            <div className="header__brand">
                <span className="header__logo">🚗</span>
                <div>
                    <div className="header__title">SAM MOYKA</div>
                    <div className="header__subtitle">Автомойка сервис</div>
                </div>
            </div>
            <div className="header__right">
                <div className={`header__balance ${balance === 0 ? 'header__balance--zero' : ''}`}>
                    <span className="header__balance-value">{formattedBalance}</span>
                    <span className="header__balance-unit">сум</span>
                </div>
                <span className="header__clock">{formattedTime}</span>
            </div>
        </header>
    );
}
