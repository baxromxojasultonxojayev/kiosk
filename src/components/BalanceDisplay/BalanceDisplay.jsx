import './style.scss';

export default function BalanceDisplay({ balance = 0 }) {
    const formattedBalance = balance.toLocaleString('uz-UZ');
    const isZero = balance === 0;

    return (
        <div className="balance">
            <div className="balance__label">Balans</div>
            <div className={`balance__amount ${isZero ? 'balance__amount--zero' : ''}`}>
                {formattedBalance}
                <span className="balance__unit">so'm</span>
            </div>
            <div className="balance__hint">
                💵 Kupyorani kupyora qabul qilgichga soling
            </div>
        </div>
    );
}
