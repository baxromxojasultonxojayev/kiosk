import { useState, useEffect } from 'react';
import './style.scss';

export default function Header() {
    const [time, setTime] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => setTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    const formattedTime = time.toLocaleTimeString('uz-UZ', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
    });


    return (
        <header className="header">
            <div className="header__brand">
                <span className="header__logo">🚗</span>
                <div>
                    <div className="header__title">LAFZ CARWASH</div>
                    <div className="header__subtitle">Avtomoyka servisi</div>
                </div>
            </div>
            <div className="header__right">
                <span className="header__clock">{formattedTime}</span>
            </div>
        </header>
    );
}
