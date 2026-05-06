import { serviceIcons } from '../../data/serviceIcons';
import './style.scss';

export default function ServiceButton({
    service,
    index,
    balance,
    isActive,
    onSelect,
}) {
    // const estimatedMinutes = balance > 0 ? balance / service.pricePerMinute : 0;
    const canAfford = balance > 0;
    const IconComponent = serviceIcons[service.command_str] || serviceIcons[service.name?.trim()];

    return (
        <button
            className={`service-btn ${isActive ? 'service-btn--active' : ''}`}
            style={{
                animationDelay: `${index * 0.06}s`,
                borderColor: isActive ? service.color : undefined,
                boxShadow: isActive ? `0 0 28px ${service.color}30` : undefined,
            }}
            disabled={!canAfford && !isActive}
            onClick={() => onSelect(service)}
        >
            {IconComponent && (
                <span className="service-btn__icon" style={{ color: service.color }}>
                    <IconComponent />
                </span>
            )}
            <span className="service-btn__name">{service.name}</span>
            {/* <span className="service-btn__price">
                {service.pricePerMinute.toLocaleString('uz-UZ')} so'm/daqiqa
            </span> */}
            {/* {canAfford && (
                <div className="service-btn__minutes" style={{ color: service.color }}>
                    {estimatedMinutes.toFixed(1)}
                    <span className="service-btn__minutes-unit">daq</span>
                </div>
            )} */}
        </button>
    );
}
