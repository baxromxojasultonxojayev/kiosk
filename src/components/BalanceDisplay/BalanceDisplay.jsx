import './style.scss';

export default function BalanceDisplay({ balance = 0 }) {
    const formattedBalance = balance.toLocaleString('ru-RU');
    const isZero = balance === 0;

    return (
        <div className="balance">
            <div className="balance__label">Баланс</div>
            <div className={`balance__amount ${isZero ? 'balance__amount--zero' : ''}`}>
                {formattedBalance}
                <span className="balance__unit">сум</span>
            </div>
            <div className="balance__hint">
                💵 Вставьте купюру в купюроприёмник
            </div>
        </div>
    );
}
